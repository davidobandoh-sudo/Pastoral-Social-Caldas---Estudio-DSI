/* Calendario litúrgico: tiempo, semana, día, ciclo dominical (A, B, C) y ciclo ferial (I, II). */
const LIT=(function(){
 const DIA=86400000;
 const u=(y,m,d)=>Date.UTC(y,m-1,d);
 const dow=t=>new Date(t).getUTCDay();          // 0 domingo
 const dif=(a,b)=>Math.round((a-b)/DIA);
 const fmt=t=>{const d=new Date(t);return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0')};

 // Pascua (Meeus/Jones/Butcher, calendario gregoriano)
 function pascua(y){
  const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,
   f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,
   i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),
   mes=Math.floor((h+l-7*m+114)/31),dia=((h+l-7*m+114)%31)+1;
  return u(y,mes,dia);
 }
 // Primer domingo de Adviento del año y (empieza el año litúrgico y+1)
 function adviento(y){
  const nav=u(y,12,25);
  return nav-((dow(nav)||7)+21)*DIA;            // cuarto domingo antes de Navidad
 }
 // Bautismo del Señor: domingo después de Epifanía (en Colombia, Epifanía se traslada al domingo entre el 2 y el 8 de enero)
 function bautismo(y){
  const e1=u(y,1,1);
  let epi=e1;while(dow(epi)!==0||dif(epi,e1)<1)epi+=DIA;   // primer domingo del 2 al 8
  let b=epi+DIA;while(dow(b)!==0)b+=DIA;                    // domingo siguiente
  if(dif(b,epi)===0)b+=7*DIA;
  // si Epifanía cae el 7 u 8, el Bautismo se celebra el lunes siguiente
  const dd=new Date(epi).getUTCDate();
  if(dd===7||dd===8)return epi+DIA;
  return b;
 }
 const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
 const DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
 const ORD=['','primera','segunda','tercera','cuarta','quinta','sexta','séptima'];

 function calcular(fecha){
  const hoy=u(fecha.getFullYear(),fecha.getMonth()+1,fecha.getDate());
  const y=new Date(hoy).getUTCFullYear();
  const P=pascua(y);
  const ceniza=P-46*DIA, ramos=P-7*DIA, jueves=P-3*DIA, viernes=P-2*DIA, sabado=P-DIA;
  const pentecostes=P+49*DIA, ascension=P+42*DIA;          // Colombia: domingo
  const trinidad=pentecostes+7*DIA, corpus=trinidad+7*DIA, corazon=corpus+5*DIA;
  const adv0=adviento(y), advAnt=adviento(y-1), bau=bautismo(y);

  let tiempo,semana=0,nombre='',color='verde',solemne='';

   if(hoy>=u(y,12,25)||hoy<=bau){                           // Navidad
   tiempo='Navidad';color='blanco';
   if(hoy===u(y,12,25))solemne='Natividad del Señor';
   if(hoy===u(y,12,26))solemne='San Esteban, primer mártir';
   if(hoy===u(y,1,1))solemne='Santa María, Madre de Dios';
   const e1=u(y,1,1);let epi=e1;while(dow(epi)!==0||dif(epi,e1)<1)epi+=DIA;
   if(hoy===epi)solemne='Epifanía del Señor';
   if(hoy===bau)solemne='Bautismo del Señor';
   if(dow(hoy)===0&&hoy>u(y,12,25)&&hoy<u(y,12,31))solemne='La Sagrada Familia';
  } else if(hoy>=adv0){                                     // Adviento
   tiempo='Adviento';semana=Math.floor(dif(hoy,adv0)/7)+1;color='morado';
  } else if(hoy>=ceniza&&hoy<P){                            // Cuaresma y Semana Santa
   if(hoy>=jueves){tiempo='Triduo Pascual';color=hoy===sabado?'blanco':'rojo';
    solemne=hoy===jueves?'Jueves Santo':hoy===viernes?'Viernes Santo':'Sábado Santo';}
   else if(hoy>=ramos){tiempo='Semana Santa';color='rojo';
    if(hoy===ramos)solemne='Domingo de Ramos';}
   else {tiempo='Cuaresma';color='morado';
    const d=dif(hoy,ceniza);
    if(d<4){semana=0;nombre='después del Miércoles de Ceniza';if(d===0)solemne='Miércoles de Ceniza';}
    else semana=Math.floor((d-4)/7)+1;}
  } else if(hoy>=P&&hoy<=pentecostes){                      // Pascua
   tiempo='Pascua';color='blanco';semana=Math.floor(dif(hoy,P)/7)+1;
   if(hoy===P)solemne='Domingo de Pascua';
   if(hoy===ascension)solemne='Ascensión del Señor';
   if(hoy===pentecostes){solemne='Pentecostés';color='rojo';}
   if(dif(hoy,P)<7&&hoy!==P)solemne=DIAS[dow(hoy)].charAt(0).toUpperCase()+DIAS[dow(hoy)].slice(1)+' de la Octava de Pascua';
  } else {                                                  // Tiempo Ordinario
   tiempo='Tiempo Ordinario';color='verde';
   if(hoy>bau&&hoy<ceniza){
    let d0=bau+DIA;                                         // lunes de la 1.ª semana
    semana=Math.floor(dif(hoy,d0)/7)+1;
   } else {
    // Se cuenta hacia atrás: el sábado antes de Adviento cierra la semana 34
    const fin=adv0-DIA;
    semana=34-Math.floor(dif(fin,hoy)/7);
   }
   if(hoy===trinidad){solemne='Santísima Trinidad';color='blanco';}
   if(hoy===corpus){solemne='Corpus Christi';color='blanco';}
   if(hoy===corazon){solemne='Sagrado Corazón de Jesús';color='blanco';}
  }

  // Solemnidades y fiestas de fecha fija
  const FIJAS={'3-19':['San José, esposo de la Virgen María','blanco'],'3-25':['La Anunciación del Señor','blanco'],
   '6-24':['Natividad de San Juan Bautista','blanco'],'6-29':['San Pedro y San Pablo','rojo'],
   '8-15':['La Asunción de la Virgen María','blanco'],'11-1':['Todos los Santos','blanco'],
   '11-2':['Todos los Fieles Difuntos','morado'],'12-8':['La Inmaculada Concepción','blanco'],
   '12-12':['Nuestra Señora de Guadalupe','blanco'],'9-14':['La Exaltación de la Santa Cruz','rojo'],
   '11-9':['Dedicación de la Basílica de San Juan de Letrán','blanco']};
  const clave=(new Date(hoy).getUTCMonth()+1)+'-'+new Date(hoy).getUTCDate();
  if(!solemne&&FIJAS[clave]&&tiempo!=='Triduo Pascual'&&tiempo!=='Semana Santa'){solemne=FIJAS[clave][0];color=FIJAS[clave][1];}
  // Cristo Rey: último domingo del Tiempo Ordinario
  if(tiempo==='Tiempo Ordinario'&&dow(hoy)===0&&semana===34){solemne='Jesucristo, Rey del Universo';color='blanco';}

  // Año litúrgico y ciclos
  const anoLit=(hoy>=adv0)?y+1:y;
  const ciclo=['C','A','B'][anoLit%3];
  const ferial=anoLit%2===1?'I':'II';

  const d=new Date(hoy);
  return {fecha:fmt(hoy), dia:DIAS[dow(hoy)], diaNum:d.getUTCDate(), mes:MESES[d.getUTCMonth()], ano:y,
   tiempo, semana, color, solemne, ciclo, ferial, anoLit,
   domingo:dow(hoy)===0,
   titulo:(function(){
    if(solemne)return solemne;
    if(tiempo==='Tiempo Ordinario')return (dow(hoy)===0?'Domingo':DIAS[dow(hoy)].charAt(0).toUpperCase()+DIAS[dow(hoy)].slice(1))+' de la semana '+semana+' del Tiempo Ordinario';
    if(tiempo==='Cuaresma')return semana? (dow(hoy)===0?'Domingo':DIAS[dow(hoy)].charAt(0).toUpperCase()+DIAS[dow(hoy)].slice(1))+' de la semana '+semana+' de Cuaresma' : DIAS[dow(hoy)].charAt(0).toUpperCase()+DIAS[dow(hoy)].slice(1)+' '+nombre;
    if(tiempo==='Adviento')return (dow(hoy)===0?'Domingo':DIAS[dow(hoy)].charAt(0).toUpperCase()+DIAS[dow(hoy)].slice(1))+' de la semana '+semana+' de Adviento';
    if(tiempo==='Pascua')return (dow(hoy)===0?'Domingo':DIAS[dow(hoy)].charAt(0).toUpperCase()+DIAS[dow(hoy)].slice(1))+' de la semana '+semana+' de Pascua';
    return DIAS[dow(hoy)].charAt(0).toUpperCase()+DIAS[dow(hoy)].slice(1)+' de '+tiempo;
   })(),
   pascua:fmt(P), ceniza:fmt(ceniza), pentecostes:fmt(pentecostes), adviento:fmt(adv0)};
 }
 return {hoy:()=>calcular(new Date()), de:f=>calcular(f), pascua};
})();
