---
layout: lab
title: Finding the rover with AprilTags
description: "Use a camera and a known landmark to correct drift in the rover’s pose."
category: robotics
importance: 2
course: CSE 276A · 2 / 5
youtube: TlwX7WG_nHs
uploader: Bryce Hackel
---

The camera sees a tag relative to its lens. Navigation needs the opposite: the robot’s position relative to the room. We inverted the observed transform and combined it with the known tag pose and the camera mounting offset.

A calibration error in the camera became a position error on the floor. This experiment gave us a way to check dead reckoning against something fixed in the room.

Part of a five-project sequence at UC San Diego with [Bryce Hackel](https://brycehackel.me/posts/1765943885817-cse-276a-slam-project/). We used a Wave Rover with a Rubik Pi 3, a Raspberry Pi camera, and ROS 2.

[Previous: Driving by dead reckoning](/projects/waypoint-navigation/) · [Next: Mapping while moving](/projects/ekf-slam/)
