---
layout: lab
title: Mapping while moving
description: "Estimate the rover’s pose and the locations of the tags at the same time."
category: robotics
importance: 3
course: CSE 276A · 3 / 5
youtube: A2PRGUle0nY
uploader: Tomasz Jezak
---

What changes when the robot no longer knows where the tags are? We used an extended Kalman filter to estimate the rover and the landmarks together. Motor commands predict the next pose. A new camera observation corrects both the pose and the map.

We ran 40 calibration tests to measure motion and observation noise. Tags near the edge of the image often appeared too far away, so we limited the usable field of view to roughly 60 degrees.

Part of a five-project sequence at UC San Diego with [Bryce Hackel](https://brycehackel.me/posts/1765943885817-cse-276a-slam-project/). We used a Wave Rover with a Rubik Pi 3, a Raspberry Pi camera, and ROS 2.

[Previous: Finding the rover with AprilTags](/projects/apriltag-localization/) · [Next: Planning around obstacles](/projects/path-planning/)
