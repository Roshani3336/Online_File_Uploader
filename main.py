# importing the required module
import matplotlib.pyplot as plt

# x axis values
y= ["FIFO","LRU","OPTIMAL"]
# corresponding y axis values
x = [7,6,6]

# plotting the points
plt.plot(x, y)

# naming the x axis
plt.xlabel('Page faults')
# naming the y axis
plt.ylabel('Comparision betn Page replacement algorithms')

# giving a title to my graph
plt.title('Page replacement algorithm graph!')

# function to show the plot
plt.show()
