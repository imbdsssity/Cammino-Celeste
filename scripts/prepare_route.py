#!/usr/bin/env python3
"""Build the site’s timestamp-free route and elevation data from the walking GPX."""

import argparse
import json
from collections import defaultdict
from datetime import datetime
from math import cos, hypot, radians
from pathlib import Path
from xml.etree import ElementTree
from zoneinfo import ZoneInfo

ITALY = ZoneInfo("Europe/Rome")
METERS_PER_DEGREE = 111_195


def projected(point, latitude):
    return point[1] * METERS_PER_DEGREE * cos(radians(latitude)), point[0] * METERS_PER_DEGREE


def simplify(points, tolerance):
    xy = [projected(point, points[0][0]) for point in points]
    keep = {0, len(points) - 1}
    spans = [(0, len(points) - 1)]
    while spans:
        first, last = spans.pop()
        x, y = xy[first]
        dx, dy = xy[last][0] - x, xy[last][1] - y
        length_squared = dx * dx + dy * dy
        worst = tolerance
        split = None
        for index in range(first + 1, last):
            px, py = xy[index][0] - x, xy[index][1] - y
            fraction = max(0, min(1, (px * dx + py * dy) / length_squared)) if length_squared else 0
            distance = hypot(px - fraction * dx, py - fraction * dy)
            if distance > worst:
                split, worst = index, distance
        if split is not None:
            keep.add(split)
            spans.extend(((first, split), (split, last)))
    return [points[index] for index in sorted(keep)]


def read_days(source):
    days = defaultdict(list)
    for track_segment in ElementTree.parse(source).iterfind(".//{*}trkseg"):
        previous_day = None
        for point in track_segment.findall("{*}trkpt"):
            timestamp = point.findtext("{*}time")
            if timestamp is None:
                raise ValueError("Each recorded track point needs a timestamp to determine its walking day.")
            now = datetime.fromisoformat(timestamp.replace("Z", "+00:00")).astimezone(ITALY)
            date = now.date()
            latitude, longitude = float(point.attrib["lat"]), float(point.attrib["lon"])
            elevation = float(point.findtext("{*}ele"))
            if date != previous_day:
                days[date].append([])
            days[date][-1].append((latitude, longitude, elevation))
            previous_day = date
    return days


def build_day(segments):
    lines, profile = [], []
    distance = 0
    for segment in segments:
        if len(segment) < 2:
            continue
        points = simplify(segment, 12)
        line, elevations = [], []
        previous = None
        for latitude, longitude, elevation in points:
            xy = projected((latitude, longitude), points[0][0])
            if previous is not None:
                distance += hypot(xy[0] - previous[0], xy[1] - previous[1])
            previous = xy
            line.append([round(latitude, 5), round(longitude, 5)])
            elevations.append([round(distance), round(elevation)])
        lines.append(line)
        profile.append(elevations)
    if not lines:
        raise ValueError("A walking day must contain at least one trace with two points.")
    return {"lines": lines, "profile": profile}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    days = read_days(args.source)
    if len(days) != 7:
        raise ValueError(f"Expected seven recorded walking days, found {len(days)}.")
    result = {"days": [build_day(days[date]) for date in sorted(days)]}
    args.output.write_text(json.dumps(result, separators=(",", ":")) + "\n")


if __name__ == "__main__":
    main()
