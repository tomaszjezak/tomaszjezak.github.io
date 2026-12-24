---
layout: lab
title: Driving by dead reckoning
description: "Calibrate a four-wheel rover and send it between waypoints without a map."
category: robotics
importance: 1
course: CSE 276A · 1 / 5
youtube: FrbNmGu4ps4
uploader: Bryce Hackel
---

The first controller had to turn a distance and heading into motor commands. We measured how far the Wave Rover traveled in a fixed time, then used those measurements to time each straight segment and turn.

A command that worked early in the session could fall short later as battery voltage dropped. A small error in a turn mattered more than it seemed: it sent the robot sideways for the entire next leg.

Part of a five-project sequence at UC San Diego with [Bryce Hackel](https://brycehackel.me/posts/1765943885817-cse-276a-slam-project/). We used a Wave Rover with a Rubik Pi 3, a Raspberry Pi camera, and ROS 2.

[Next: Finding the rover with AprilTags](/projects/apriltag-localization/)
