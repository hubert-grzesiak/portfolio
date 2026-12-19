import json
import tempfile
import unittest
from datetime import datetime, timezone
from email.utils import format_datetime
from pathlib import Path
from unittest.mock import patch

import news


def feed_xml(feed, date, titles):
    host = news.urlsplit(feed).netloc
    items = "".join(
        f"<item><title>{title}</title><link>https://{host}/{i}/?utm_source=rss</link>"
        f"<pubDate>{format_datetime(date)}</pubDate><description>{'Facts. ' * 100}</description></item>"
        for i, title in enumerate(titles)
    )
    return f"<rss><channel>{items}</channel></rss>".encode()


class NewsTest(unittest.TestCase):
    def test_openrouter_default_and_local_env(self):
        with tempfile.TemporaryDirectory() as folder, patch.object(news.os, "environ", {}):
            path = Path(folder) / ".env"
            path.write_text('export OPEN_ROUTER_API_KEY = "fixture" # test\n')
            with patch.object(news, "LOCAL_ENV", path):
                self.assertEqual(news.model_config(), ("openai/gpt-6-luna", "fixture"))
                self.assertNotIn("OPEN_ROUTER_API_KEY", news.os.environ)
                news.os.environ["CI"] = "true"
                with self.assertRaisesRegex(SystemExit, "OPEN_ROUTER_API_KEY"):
                    news.model_config()
                news.os.environ.update(NEWS_TEXT_MODEL="", OPEN_ROUTER_API_KEY="fixture-ci")
                self.assertEqual(news.model_config(), (news.ROUTED_LUNA, "fixture-ci"))

    def test_luna_providers(self):
        item = {"title": "News", "date": "2026-12-19", "url": "https://openai.com/news/"}
        draft = {"title": "Example", "summary": "Details", "paragraphs": ["First", "Second"]}
        choice = {"finish_reason": "stop", "message": {"content": json.dumps(draft)}}
        for model, host in [("gpt-6-luna", "api.openai.com"), ("openai/gpt-6-luna", "openrouter.ai")]:
            with self.subTest(model=model), patch.object(news, "post_json", return_value={"choices": [choice]}) as post:
                self.assertEqual(news.generate(item, "Untrusted text", model, "mock"), draft)
                url, _, payload = post.call_args.args
                self.assertEqual(news.urlsplit(url).hostname, host)
                self.assertEqual(payload["model"], model)
                self.assertTrue(payload["response_format"]["json_schema"]["strict"])
                self.assertEqual(json.loads(payload["messages"][1]["content"])["source"], "Untrusted text")
                self.assertNotIn("Untrusted text", payload["messages"][0]["content"])

    def test_skip_incomplete_or_refused_output(self):
        item = {"title": "News", "date": "2026-12-19", "url": "https://openai.com/news/"}
        for choice in [
            {"finish_reason": "length", "message": {"content": "partial"}},
            {"finish_reason": "stop", "message": {"refusal": "Declined"}},
        ]:
            with patch.object(news, "post_json", return_value={"choices": [choice]}):
                self.assertIsNone(news.generate(item, "Source", news.LUNA, "mock"))

    def test_no_cross_provider_fallback(self):
        for model, missing in [(news.LUNA, "OPENAI_API_KEY"), (news.ROUTED_LUNA, "OPEN_ROUTER_API_KEY")]:
            with patch.object(news.os, "environ", {"NEWS_TEXT_MODEL": model, "GOOGLE_API_KEY": "mock", "CI": "true"}):
                with self.assertRaisesRegex(SystemExit, missing):
                    news.refresh(True, True)

    def test_feed_boundary_and_duplicates(self):
        feed = news.FEEDS["gta-6"][0]
        now = datetime.now(timezone.utc)
        data = feed_xml(feed, now, ["GTA VI updates", "Other games", "GTA VI updates!", "GTA 6 news"])
        data = data.replace(b"www.videogameschronicle.com/3", b"untrusted.example/3")
        items = list(news.read_feed(data, feed, "gta-6", now))
        self.assertEqual(len(items), 2)
        self.assertEqual(len(list(news.select(items, []))), 1)
        self.assertNotIn("?", items[0]["url"])
        old = [{"title": "GTA VI updates", "sources": [items[0]["url"].rstrip("/")]}]
        self.assertEqual(list(news.select(items, old)), [])
        self.assertEqual(list(news.read_feed(data, feed, "gta-6", now + news.timedelta(days=8))), [])

    def test_brief_filters(self):
        item = {"topic": "ai", "title": "Product update", "date": "2026-01-03", "url": "https://openai.com/news/"}
        draft = {"title": "A first look at the new feature", "summary": "Details " * 8,
                 "paragraphs": ["Model output. " * 20, "More details. " * 20]}
        def parse(**changes):
            return news.brief(item, "Product details", {**draft, **changes}, "2026-01-04")
        self.assertEqual(parse()["sources"], [item["url"]])
        self.assertIsNone(parse(title="Product update delivered 99% faster"))
        self.assertIsNone(parse(title="<script>Try this product</script>"))
        self.assertIsNone(parse(paragraphs=["Too short"]))
        self.assertIsNone(parse(summary=None))
        self.assertIsNone(news.brief(item, draft["paragraphs"][0], draft, "2026-01-04"))

    def test_two_runs_only_one_post_per_topic(self):
        def sample(feed):
            return feed_xml(feed, datetime.now(timezone.utc), ["GTA 6 " + feed, "Another GTA 6 " + feed])

        def draft(item, *args):
            return {"title": "What changed in the latest release of " + item["topic"],
                    "summary": "An update to the latest version of the game and its tools.",
                    "paragraphs": ["Changes to the latest game. " * 7, "Some more details. " * 10]}

        with (
            tempfile.TemporaryDirectory() as folder,
            patch.object(news, "DIRECTORY", Path(folder)),
            patch.object(news, "fetch", side_effect=sample),
            patch.object(news, "generate", side_effect=draft) as generate,
            patch.object(news.os, "environ", {"OPEN_ROUTER_API_KEY": "mock", "CI": "true"}),
        ):
            for name in ("links", "generated", "stories"):
                (Path(folder) / (name + ".json")).write_text("[]")
            news.refresh(False, True)
            news.refresh(False, True)
            posts = json.loads((Path(folder) / "generated.json").read_text())
            self.assertEqual(generate.call_count, 3)
            self.assertTrue(all(call.args[2] == news.ROUTED_LUNA for call in generate.call_args_list))
            self.assertEqual({post["topic"] for post in posts}, set(news.FEEDS))
            self.assertEqual(len(posts), 3)

    def test_article_data(self):
        stories = []
        for file in ("stories.json", "generated.json"):
            stories.extend(json.loads((news.DIRECTORY / file).read_text()))
        self.assertEqual(len(stories), len({story["slug"] for story in stories}))
        for story in stories:
            self.assertIn(story["topic"], news.FEEDS)
            self.assertRegex(story["slug"], "^[a-z0-9-]+$")
            self.assertTrue(story["sources"] and story["paragraphs"])
            if "related" in story:
                self.assertTrue((news.DIRECTORY.parent / "blog" / (story["related"] + ".mdx")).exists())
