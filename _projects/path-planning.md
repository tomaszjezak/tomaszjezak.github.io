---
layout: lab
title: Planning around obstacles
description: "Trade a short path for more clearance by changing a single safety margin."
category: robotics
importance: 4
course: CSE 276A · 4 / 5
youtube: 3p6C6o8Oi9U
uploader: Tomasz Jezak
---

We placed an obstacle in the middle of the test area. A probabilistic roadmap samples free positions, connects nearby positions when the line between them is clear, and uses Dijkstra’s algorithm to find a short route through that graph.

The robot has width. We expanded the obstacle by the rover’s radius before searching. Increasing that margin made the route less aggressive without changing the search algorithm.

Part of a five-project sequence at UC San Diego with [Bryce Hackel](https://brycehackel.me/posts/1765943885817-cse-276a-slam-project/). We used a Wave Rover with a Rubik Pi 3, a Raspberry Pi camera, and ROS 2.

[Previous: Mapping while moving](/projects/ekf-slam/) · [Next: Covering the whole floor](/projects/coverage-planning/)
