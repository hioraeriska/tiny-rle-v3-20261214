f=require('fs')
f.writeFileSync('/output/'+(n=f.readdirSync('/input')[0]),f.readFileSync('/input/'+n,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))