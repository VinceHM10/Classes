# 🚀 JavaScript Classes Practice

## JSA#3

A JavaScript practice script exploring object creation with constructor functions and classes, as well as class-based inheritance.

This project is part of my study and preparation workflow for the **JavaScript Certified Associate (JSA)** certification.

## 📌 Core Learning Objectives

- Creating objects with constructor functions and the `new` keyword
- Passing object data with destructuring
- Defining class constructors, public fields, and instance methods
- Using a private class field for longitude
- Defining a static helper method to compare object IDs
- Extending a class with `extends`, calling the parent constructor with `super()`, and overriding a method
- Using a getter and setter to read and update a list of producers
- Returning a class from a function

The script includes examples of `VehicleV`, `Vehicle`, and `VehicleA` constructor functions; the `VehicleX` and `Bus` classes; the `spaceShuttle` class; and the `Master` and `Masters` classes returned by `musicClass()` and `DJ()`.

## 🛠️ Tech Stack & Environment

- **Runtime:** Node.js v20+ (or compatible LTS version)
- **Development environment:** macOS (MAC PRO M5 MAX)/ Visual Studio Code
- **Language:** JavaScript
- **Dependencies:** None

---

## 🏃‍♂️ How to Run Locally

### 1. Clone the repository

```bash
git clone <VinceHM10>
cd <Classes>
```

### 2. Execute the practice script

Run the script using the Node.js runtime environment directly from your terminal:

````bash
node class.js 
````  

## Notes

- `getPosition()` is a regular method. In `DJ()`, `crafter` is an accessor defined with a getter and setter.
- The producer list is stored in the public `producers` property of each `Masters` instance.
- The examples print their results to the console.
