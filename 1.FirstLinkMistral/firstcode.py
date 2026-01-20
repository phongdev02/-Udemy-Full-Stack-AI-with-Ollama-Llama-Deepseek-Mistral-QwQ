# -*- coding: utf-8 -*-
print("hello world!")

name = "Phong"
age = 15
height = 1.64
weight = 58
is_gamer = False

print(name)
print(age)
print(height)
print(weight)
print(is_gamer)

user_name = input("whats your name ?")
print("Wellcome, ", user_name)

x = 1.2
y = 6
print(x+y)

age = int(input("input your age : "))
if age > 24:
  print("your are a men")
  print("Your can drink water")

count = 0

while count < 5:
  print("number : ", count)
  count += 1;

gameList = ["game 1", "Game 2", "Game 3"]

print(gameList[1])

for game in gameList:
  print("the game is : ", game)

def say_hello():
  print("hello World!")

say_hello()
say_hello()
say_hello()