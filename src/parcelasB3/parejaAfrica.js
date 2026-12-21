import {blank,outline,pane,canopy} from './casas.js'

// Àfrica. A single setback in plan separates the upstairs shutters
// closest to the party wall. A brick-red garage and a flat header
// are staggered below them, before the screen turns along Las Vegas.
const white='#fbfaf3',teak='#bb8148',dark='#594234',wall=blank(white),shade='#eadfd0'
const a=[-339.8,-255.9],b=[-338.9,-268.3]
const main=(p,h=6.188,d=a)=>outline(p,white,d,[2,h])
const low=(p,h=3.063,d=a)=>outline(p,white,d,[1,h])
const wood=(t,w,c=teak,y=.813,head=2.241)=>pane(t,w,'mallorquina',y,head,c)
const trim=(t,w,c=white)=>[t,w,6.127,.439,.017,c]
export const parejaAfrica=[
 [494,0,'-339.8,-255.9/-341.6,-256/1','34az',{whole:[4,2,-341.4,-260.3,3,-339.5,-260.1],align:a,domestic:true,ground:[],plain:true,
    shelter:{points:[2,1,0,3],top:2.965,n:1,wall:1,metal:white,colour:white}}],
 [495,0,'-334.9,-255.4/-339.8,-255.9/2','34bb',{...main([12,6,-331.3,-263.7,11,-334.8,-257.4]),ground:[wood(.516,3.988,teak,.886,2.127)]}],
 [495,1,'-339.8,-255.9/-339.5,-260.1/2','34az',{...wall,upper:[wood(.271,1.065),wood(.854,.901)],ground:[pane(.336,1.127,'liston',.046,2.258,white)],
    ledges:[trim(.62,3.178),[.516,4.52,2.712,.442,2.218,white]]}],
 [495,3,'-337.4,-260.1/-337.2,-264.1/2','34ay',{...wall,ground:[pane(.503,2.462,'persiana',.051,2.377,'#a46b4f')],upper:[wood(.278,.733,teak,1.191,2.42),wood(.769,1.138,teak,.491,1.763)],
   ledges:[canopy(.491,4.214,1.875,2.578,'#ae5139'),trim(.313,1.718)]}],
 [495,7,'-330.6,-263.7/-330.7,-260.9/2','34ce',{...wall,upper:[wood(.527,1.383)]}],
 [495,8,'-330.7,-260.9/-330.9,-257.8/2','34bc',{...wall,upper:[wood(.476,1.391,teak,.479,1.929)]}],
 [495,10,'-330.9,-257.2/-334.8,-257.4/2','34bb',{...wall,ground:[wood(.474,2.913)]}],
 [496,0,'-328.8,-260.8/-330.7,-260.9/1','34ce',low([4,2,-330.6,-263.7,3,-328.7,-263.6])],
 [497,0,'-328.8,-260.8/-329,-257.1/1','34bb',low([9,4,-334.9,-255.4,8,-330.7,-260.9])],
 [497,1,'-329,-257.1/-329.2,-254.3/1','34bb',{...wall,porticoSide:true}],
 [497,2,'-329.2,-254.3/-334.9,-254.7/1','34bb',{...wall,cornerPorch:{width:5.427,depth:2.377,post:.213,soffit:.251,inside:shade,
   windows:[[2.302,3.021,.266,2.347,'galeria','#805642'],[4.486,.857,.125,2.344,'liston',teak]]}}],

 [498,0,'-340,-264.6/-344.9,-265/1','34az',low([4,2,-344.6,-268.3,3,-339.7,-267.9],2.491,b)],
 [498,1,'-344.9,-265/-344.6,-268.3/1','34ay',{...wall,ground:[pane(.515,2.994,'liston',.062,2.21,dark)],ledges:[[.5,3.619,2.197,.306,.28,white]]}],
 [499,0,'-330.6,-263.7/-331.3,-263.7/2','34ay',main([10,5,-338.6,-272.6,9,-330.5,-265.7],6.188,b)],
 [499,2,'-335.6,-264/-335.4,-268.1/2','34ay',{...wall,upper:[wood(.755,.732,dark,1.191,2.42),wood(.284,1.118,dark,.491,1.763)],ledges:[trim(.682,1.54)]}],
 [499,4,'-338.9,-268.3/-338.6,-272.6/2','34az',{...wall,ground:[pane(.58,1.024,'nogal',.036,2.236,dark)],
    ledges:[trim(.264,2.216),[.5,4.588,2.672,.492,1.919,white]]}],
 [499,5,'-338.6,-272.6/-330.5,-272.1/2','34ax',{...wall,upper:[wood(.418,1.193,dark)],ground:[wood(.489,1.767,dark)]}],
 [499,8,'-330.3,-270.1/-330.5,-265.7/2','34ce',{...wall,upper:[wood(.446,1.181)],ground:[wood(.637,1.632)],rails:[[.489,4.136,1.884,'madera',dark,1,1]]}],
 [500,0,'-330.5,-272.1/-328.5,-272/1','34ce',low([6,3,-330.5,-265.7,5,-330.5,-270.1],3.021,b)],
 [500,1,'-328.5,-272/-328.9,-265.6/1','34ce',{...wall,loggias:[{from:0,to:0,walkIn:true,t:.5,w:6.193,d:1.555,guard:0,wall:0,soffit:.215,
   inside:shade,lining:shade,posts:[[.518,.262,.011]],slots:[[.267,1.622,.077,2.412,'galeria',dark],[.715,2.261,.692,1.543,'mallorquina',teak]]}]}],
 [501,0,'-338.9,-268.3/-340.4,-268.3/1','34az',low([4,2,-340.1,-272.8,3,-338.6,-272.6],3.162,b)]
]
