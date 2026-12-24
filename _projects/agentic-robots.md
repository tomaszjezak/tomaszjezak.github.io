---
layout: lab
title: A robot hand that stacks blocks
description: A vision model, an xArm, and an XHand at a tabletop. Picking up the first cube was only half the problem.
category: robotics
station: arm
importance: 0
course: CSE 252D
---

**Agentic Solutions for General Purpose Robotics** was a UC San Diego team project with Alexiy Buynitsky, Conor McGartoll, Marco Lorenz, and me.

## Can a robot tell when a grasp fails?

We gave a real xArm fitted with a dexterous XHand a simple goal: put one cube on top of another. Our design split the work between a high-level planner and tools for perception, grasping, motion, and execution. We used Gemini Robotics-ER 1.6 in the initial tabletop experiments.

## Ten physical trials

The hand grasped the first cube in **7 of 10 trials**. It completed the stack in **1 of 10**. The physical runs were open-loop: once a motion began, the robot didn't check whether the cube was still in its hand before continuing.

The next question was where to put feedback. A camera check after lifting could tell the planner whether to move toward the target or try the grasp again. We explored that idea in a separate software prototype with a simulated executor, not as a demonstrated fix on the physical arm.

The interactive model illustrates the intended motion. It isn't footage or a replay of a measured trajectory.
