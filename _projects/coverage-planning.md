---
layout: lab
title: Covering the whole floor
description: "Give a rover a cleaning robot’s job: visit every reachable part of the room."
category: robotics
station: rover
importance: 5
course: CSE 276A · 5 / 5
youtube: y-iNzdthmXc
uploader: Tomasz Jezak
---

We divided the floor into 10 cm squares. At 10 Hz, the rover marked cells under its footprint as visited, using the pose from our SLAM system. The resulting grid held three states: wall, visited, and unvisited.

Choosing a nearby cell was not enough. We favored cells ahead of the rover to avoid turns, which were a major source of drift, and used the surrounding cells to steer toward open patches. The final demo brings mapping, localization, and planning together.

Part of a five-project sequence at UC San Diego with [Bryce Hackel](https://brycehackel.me/posts/1765943885817-cse-276a-slam-project/). We used a Wave Rover with a Rubik Pi 3, a Raspberry Pi camera, and ROS 2.

[Previous: Planning around obstacles](/projects/path-planning/)
