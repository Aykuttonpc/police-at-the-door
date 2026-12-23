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
p.record()
p.start()
time.sleep(0.5)


def do(text, rest=0.4):
    p.press(text)
    p.mark(text)
    time.sleep(rest)


do('Unlock the phone', 0.8)
p.shot('2-phone')
do('Messages')
do('.*Randy .brother-in-law.*', 1)
do('Don’t tell anyone, I bought it.*', 0.5)
do('Delete', 0.8)
do('Back')
do('Back')
do('Photos', 0.8)
do('On my throne', 1)
p.shot('3-photo')
do('Delete', 0.8)
do('Back')
do('I’m ready.*', 4)
p.shot('4-door')
do('The phone was out of storage.*', 2)
do('Continue', 2)
do('It was spent for the good.*', 2.5)
p.shot('5-answer')
p.stop()
