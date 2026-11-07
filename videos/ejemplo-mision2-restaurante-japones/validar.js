// Validación matemática del video: se ejecuta en el navegador antes de renderizar.
// Los números salen de datos.json (window.DATOS); aquí se recalculan de forma independiente.
function validarVideo(){
 const s=DATOS.sistema,{a11,a12,b1,a21,a22,b2}=s;
 const D=a11*a22-a12*a21,Dx=b1*a22-a12*b2,Dy=a11*b2-b1*a21;
 if(D===0)throw new Error('D=0: no hay solución única');
 const x=Dx/D,y=Dy/D;
 const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
 const got={D,Dx,Dy,x,y},exp=DATOS.esperado;
 for(const k in exp)if(got[k]!==exp[k])throw new Error('Validación fallida: '+k+'='+got[k]+' (esperado '+exp[k]+')');
 if(a11*x+a12*y!==b1||a21*x+a22*y!==b2)throw new Error('La solución no cumple las ecuaciones');
 if((b1*a22)-(a12*b2)!==DATOS.intermedios.dx_p-DATOS.intermedios.dx_s||(a11*b2)-(b1*a21)!==DATOS.intermedios.dy_p-DATOS.intermedios.dy_s)throw new Error('Operaciones intermedias incorrectas');
 // lo que se ve en pantalla debe coincidir con lo calculado
 const tex=Array.from(document.querySelectorAll('.mt')).map(a=>a.textContent).join(' ').replace(/\u200b/g,'');
 const must=[fmt(Dx),fmt(Dy),fmt(x),fmt(y),fmt(b1),fmt(b2)].concat(DATOS.visibles_extra);
 for(const t of must)if(!tex.includes(t))throw new Error('Falta en pantalla: '+t);
 window.MATH={D,Dx,Dy,x,y,ok:true};
}
