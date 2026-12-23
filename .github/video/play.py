import time
from phone import Phone

p = Phone('com.oopsgames.policeatthedoor')
p.launch()
p.wait('Whose phone are you wiping.*')
time.sleep(4)
p.shot('1-menu')
p.press('The Elevator Fund.*')
p.wait('Unlock the phone')
time.sleep(6)
# The detective is a 3D scene: at full speed the simulator stands still while it loads.
p.clock(20)
p.record()
time.sleep(10)
p.start()
p.rest(1.5)


def do(text, rest=0.6):
    p.press(text, 600)
    p.mark(text)
    p.rest(rest)


do('Unlock the phone', 1)
p.shot('2-phone')
do('Messages', 0.9)
do('.*Randy .brother-in-law.*', 1.3)
do('Don’t tell anyone, I bought it.*', 0.8)
do('Delete', 1)
do('Back')
do('Back')
do('Photos', 1)
do('On my throne', 1.4)
p.shot('3-photo')
do('Delete', 0.9)
do('Back')
do('I’m ready.*', 2)
p.shot('4-door')
p.wait('The phone was out of storage.*', 600)
p.rest(1.4)
do('The phone was out of storage.*', 1.6)
do('Continue', 1.8)
do('It was spent for the good.*', 2)
p.shot('5-answer')
p.stop()
