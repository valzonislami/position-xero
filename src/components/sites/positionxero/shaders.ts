// Each pass works in display space, including the case study artwork.
export const quad = `
varying vec2 st;
void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }
`;
export const surface = `
varying vec2 st;
varying vec3 eye,face;
void main(){
 st=uv;
 vec4 view=modelViewMatrix*vec4(position,1.);
 eye=-view.xyz;face=normalMatrix*normal;
 gl_Position=projectionMatrix*view;
}
`;

const helpers = `
float rand(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
float field(vec2 p,float t){
 p+=vec2(sin(4.*p.y+t),cos(5.*p.x-t))*.17;
 return .5+.19*sin(p.x*6.+t)+.18*cos(p.y*7.-t)+.12*sin(dot(p,vec2(9.,5.))+t);
}
float grid(vec2 p,vec2 count,float scroll){
 vec2 d=abs(fract(p*count-vec2(0.,scroll*1.5))-.5);
 return .1*smoothstep(.46,.5,max(d.x,d.y));
}
float crosses(vec2 p,float scroll){
 vec2 d=abs(fract(9.*p+vec2(0.,.1*scroll))-.5);
 return .3*(1.-smoothstep(.0015,.003,min(d.x,d.y)))*step(max(d.x,d.y),.028);
}
`;

export const wallVertex = `
uniform float size;
varying vec2 st;
void main(){
 st=uv;
 float a=position.x*3.14159265;
 vec3 p=vec3(sin(a),3.*position.y,-cos(a))*.4925*size;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}
`;
export const wallFragment =
  helpers +
  `
uniform sampler2D letters,atlas,previous,nextPhoto;
uniform float time,intro,work,scroll,serviceMode,seed,pattern;
uniform vec2 res;
varying vec2 st;
void main(){
 vec2 screen=gl_FragCoord.xy/res;
 float aspect=res.x/res.y;
 float lines=grid(st,mix(vec2(64.),vec2(75.,50.),serviceMode),scroll);
 float marks=crosses(st,scroll);
 if(serviceMode>.5){
   float haze=exp(-120.*dot(screen-vec2(.55,.85),screen-vec2(.55,.85)));
   gl_FragColor=vec4(vec3(lines+marks)+vec3(.12,.14,.17)*haze,1.);
   return;
 }
 float count=rand(floor(st*4.)+11.)<.5?4.:8.;
 vec2 id=floor(st*count),tile=fract(st*count)-.5;
 float gap=step(max(abs(tile.x),abs(tile.y)),.5-.003*count);
 float pulse=rand(id+seed);
 vec2 uv=screen+step(.67,pulse)*vec2(rand(id+11.)-.5,pulse-.5)*.65;
 float t=time*.1;
 vec2 p=(uv-.5)*vec2(aspect,1.);
 float f=field(p*.72,t);
 float g=field(p.yx*.78+1.9,t+.7);
 vec3 rgb=vec3(.02,.027,.039);
 if(pattern<.5) rgb=vec3(.1,.66,.9)*vec3(f*f,g*g,f);
 else if(pattern<1.5) rgb=vec3(step(.5,fract(f*7.)));
 else {
   rgb=mix(rgb,vec3(.18,.902,1.),smoothstep(.42,.92,f));
   rgb=mix(rgb,vec3(1.,.416,.122),smoothstep(.82,1.,g));
 }
 float words=smoothstep(.1,.3,intro)*(1.-smoothstep(.9,1.,intro));
 rgb*=step(pattern<.5?0.:.23,pulse)*(1.-.5*words);
 vec2 printUV=(st-.5)*vec2(2.,9.632)+1.;
 printUV.x+=sin(floor(printUV.y)*3.+time)*.1;
 rgb+=.2*texture2D(letters,fract(printUV)*1.3).a*(1.-words);
 float wipe=fract(work*8.);
 vec2 fit=min(vec2(1.),vec2(aspect*.5625,1.77778/aspect));
 vec2 photoUV=(screen-.5)*fit+.5;
 vec3 a=texture2D(previous,photoUV-vec2(.5*wipe,0.),4.).rgb*step(.125,work);
 vec3 b=texture2D(nextPhoto,photoUV+vec2(.5*(1.-wipe),0.),4.).rgb;
 vec3 photo=mix(a,b,smoothstep(screen.x-.03,screen.x+.03,1.06*wipe-.03));
 photo=mix(vec3(max(photo.r,max(photo.g,photo.b))),photo,2.);
 rgb=mix(rgb,photo*.82,smoothstep(0.,.3,6.4*work-screen.x)*(1.-smoothstep(.9,1.,work)));
 vec2 at=mat2(.99875,.05,-.05,.99875)*p/aspect*vec2(1.5,4.36)+.5;
 rgb*=1.-smoothstep(.1,1.9,length(tile));
 rgb+=.45*words*texture2D(atlas,fract(at+vec2(intro*.12,0.))).a;
 float dots=.9-.36*smoothstep(.2,.5,length(fract(st*414.)-.5));
 rgb*=gap*dots*.5*(1.-smoothstep(.05,.55,length(st-.5)));
 gl_FragColor=vec4(mix(rgb,vec3(1.),lines+marks),1.);
}
`;

export const glass =
  helpers +
  `
uniform sampler2D backdrop;
uniform vec2 res;
uniform float time;
varying vec3 eye,face;
varying vec2 st;
void main(){
 vec2 screen=gl_FragCoord.xy/res;
 vec3 n=normalize(face),v=normalize(eye);
 vec2 bend=n.xy*(1.-.7*n.z);
 vec2 ripple=vec2(field(9.*st,time*.11),field(st.yx*9.,-time*.12));
 float frost=smoothstep(.3,.8,field(st+2.*ripple,time*.12))*min(1.,res.x/res.y*1.36);
 vec3 transmitted=vec3(0.);
 for(int i=0;i<8;i++){
   vec2 tap=gl_FragCoord.xy+float(i)*vec2(7.862,15.185);
   vec2 r=vec2(rand(tap),rand(tap.yx+39.));
   vec2 base=screen-.10*bend+(r-.5)*frost*.024;
   vec2 offset=bend*(.01+.012*r.x);
   transmitted+=vec3(texture2D(backdrop,base-offset).r,texture2D(backdrop,base-2.*offset).g,texture2D(backdrop,base-4.*offset).b);
 }
 vec3 reflection=reflect(v,n);
 float rim=pow(1.-abs(dot(v,n)),5.);
 float studio=pow(max(0.,sin(reflection.x*8.+3.*reflection.y)),14.)*.46;
 studio+=.035+.2*smoothstep(.45,.95,abs(reflection.y));
 vec3 color=transmitted*(.257-.12*rim)+vec3(.9,.95,1.)*studio*(.17+rim*.6);
 gl_FragColor=vec4(color,1.);
}
`;

export const monitor = `
uniform sampler2D art;
uniform float fade,speed;
varying vec3 eye,face;
varying vec2 st;
void main(){
 vec3 n=normalize(face),v=normalize(eye);
 float facing=abs(dot(n,v));
 vec2 across=(v-n*dot(n,v)).xy;
 vec2 p=(st-.5)*.88-across*.055+vec2(speed*.15,0.);
 vec2 d=p*dot(p,p);
 vec3 col=vec3(texture2D(art,.5+p-.21*d).r,texture2D(art,.5+p-.23*d).g,texture2D(art,.5+p-.25*d).b);
 col=mix(col,vec3(smoothstep(0.,.2,v.x)),.05);
 col*=1.-smoothstep(.49,.9,length(st-.5));
 col+=.09*pow(1.-facing,2.5);
 vec2 corner=(abs(st-.5)-.5)*vec2(7.9462,4.4698)+.05;
 float edge=1.-smoothstep(.038,.062,length(max(corner,vec2(0.))));
 gl_FragColor=vec4(col*1.3,edge*fade);
}
`;

export const reel = `
uniform float item,index,dive,peel,open,size,aspect;
varying vec2 st;
void main(){
 float x=position.x*.453333+(item+1.-index)*.95-.05*(1.-peel);
 if(item<1.5)x-=open*.5;
 float z=-4.*dive*(1.-peel)*sin(x*3.14159+8.*(1.-dive)-2.*peel);
 vec4 clip=projectionMatrix*modelViewMatrix*vec4(x*size,position.y*.3*size,z,1.);
 float blend=item>1.5?smoothstep(0.,1.,open*1.3-uv.x*.3):0.;
 gl_Position=mix(clip,vec4(position.xy*2.,0.,1.),blend);
 vec2 fit=min(vec2(1.),vec2(aspect*.5625,1.77778/aspect));
 st=mix(uv,(uv-.5)*fit+.5,blend);
}
`;
export const reelColor = `
uniform sampler2D art;
uniform float item,black;
varying vec2 st;
void main(){
 float brightness=item>1.5?1.-black:1.-smoothstep(.3,1.,length(st-.5));
 gl_FragColor=vec4(texture2D(art,st).rgb*brightness*.7,1.);
}
`;

export const finish =
  helpers +
  `
uniform sampler2D wall,prism,services;
uniform vec2 res,pointer;
uniform float load,light,dive,scroll,wake;
varying vec2 st;
void main(){
 vec2 p=st-.5;
 vec2 center=p*res/max(res.x,res.y);
 float radial=smoothstep(0.,.2+.7*load,1.4*load-length(center));
 vec2 uv=.5+p*(.5+.5*load)-.1*sin(3.14159*radial)*normalize(center+.000001);
 float glow=wake*exp(-55.*dot(pointer-uv,pointer-uv));
 uv+=glow*(uv-pointer)*.17;
 float r=length(p);
 vec4 glass=texture2D(prism,uv);
 vec3 base=mix(texture2D(wall,uv).rgb,glass.rgb,glass.a);
 // A small, soft halo around the backlit letters.
 float halo=0.;
 if(light<1.){
   for(int i=0;i<8;i++){
     float a=float(i)*.785398;
     vec2 q=uv+vec2(cos(a),sin(a))*vec2(.008,.011);
     halo+=smoothstep(.85,1.,texture2D(wall,q).g);
   }
   base+=halo*.013;
 }
 vec3 dark=base*(1.-smoothstep(0.,1.2,r))*(1.+glow*.75);
 float vignette=1.-smoothstep(.3,1.5,r);
 vec2 planeUV=(uv-.5)*vec2(res.x/res.y,1.)*8./14.8+.5;
 float gridValue=grid(planeUV,vec2(64.),scroll*10.)*.2+crosses(planeUV,scroll*10.);
 vec3 white=vec3(.823,.896,.913)*(1.-gridValue)*vignette;
 white=mix(white,vec3(.85,.89,.9)+.12*glass.rgb,glass.a*smoothstep(.03,.32,dive));
 vec3 col=mix(dark,white,smoothstep(0.,.002,light*1.002-dot(uv,vec2(.22,.78))));
 float widen=smoothstep(.4,.78,dive);
 float blade=abs(dot(vec2(p.x*res.x/res.y,p.y),vec2(.656,.755)));
 float opening=(.125*smoothstep(0.,.45,dive)+widen*1.45);
 float edge=1.-smoothstep(opening,opening+.018,blade);
 vec3 svc=texture2D(services,uv).rgb*vignette;
 vec3 streak=mix(vec3(.32,.78,1.)*(1.8-blade),svc,smoothstep(.38,.72,dive));
 col=mix(col,streak,smoothstep(.025,.24,dive)*edge);
 col=mix(col,svc,smoothstep(.65,.85,dive));
 gl_FragColor=vec4(col*1.3*smoothstep(0.,.5,radial),1.);
}
`;
