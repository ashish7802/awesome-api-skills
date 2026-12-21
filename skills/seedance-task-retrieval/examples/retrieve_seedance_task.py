"""Retrieve the state of one previously submitted Seedance job."""

import argparse
import json
import os
import sys
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

TASK_API = "https://api.acedata.cloud/seedance/tasks"


def task_result(task):
    """Return the task state and the optional delivered video URL."""
    if task.get("success") is False:
        return "lookup-error", None
    if not task.get("finished_at"):
        return "pending", None

    response = task.get("response") or {}
    data = response.get("data") or {}
    if response.get("success") is False or data.get("status") == "failed":
        return "failed", None

    if response.get("success") is True and data.get("status") == "succeeded":
        content = data.get("content") or {}
        video_url = data.get("video_url") or content.get("video_url")
        if isinstance(video_url, str) and video_url:
            return "succeeded", video_url
        return "succeeded-without-video", None

    return "unrecognized-terminal-response", None


def retrieve_task(task_id, api_key):
    body = json.dumps({"action": "retrieve", "id": task_id}).encode()
    request = Request(
        TASK_API,
        data=body,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        method="POST",
    )
    with urlopen(request, timeout=20) as response:
        task = json.load(response)
    if not isinstance(task, dict):
        raise ValueError("Expected a JSON task object")
    return task


def self_test():
    url = "https://example.com/fixture.mp4"
    complete = {"finished_at": 1766329518.051}
    good = {"success": True, "data": {"status": "succeeded", "video_url": url}}
    nested = {
        "success": True,
        "data": {"status": "succeeded", "content": {"video_url": url}},
    }
    no_video = {"success": True, "data": {"status": "succeeded"}}
    assert task_result({"response": good}) == ("pending", None)
    assert task_result({**complete, "response": good}) == ("succeeded", url)
    assert task_result({**complete, "response": nested}) == ("succeeded", url)
    assert task_result({**complete, "response": {"success": False}}) == ("failed", None)
    assert task_result({**complete, "response": no_video}) == ("succeeded-without-video", None)
    assert task_result(complete) == ("unrecognized-terminal-response", None)
    assert task_result({"success": False}) == ("lookup-error", None)
    print("Seven offline task response cases passed.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--task-id", help="Task ID returned by the original Seedance submission")
    mode.add_argument("--self-test", action="store_true", help="Run the local response examples")
    options = parser.parse_args()

    if options.self_test:
        self_test()
        return 0

    api_key = os.getenv("ACEDATACLOUD_API_TOKEN")
    if not api_key:
        parser.error("set ACEDATACLOUD_API_TOKEN before looking up a task")

    try:
        task = retrieve_task(options.task_id, api_key)
    except HTTPError as error:
        print(f"Task lookup returned HTTP {error.code}.", file=sys.stderr)
        return 1
    except (URLError, TimeoutError, ValueError):
        print("Task lookup failed before returning a usable response.", file=sys.stderr)
        return 1

    state, asset = task_result(task)
    print(json.dumps({"state": state, "has_video": asset is not None}))
    return int(state in {"lookup-error", "unrecognized-terminal-response"})


if __name__ == "__main__":
    sys.exit(main())
