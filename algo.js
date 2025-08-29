
 const CalculoErrores = ( ) => {


    let ValorVerdadero = prompt("ingles el valor verdadero");
    let ValorAproximado = prompt("ingre el valor aproximado");

    ValorVerdadero = Number(ValorVerdadero);
    ValorAproximado = Number(ValorAproximado);
  
    let respuestaErrorAbsoluto = ValorVerdadero - ValorAproximado;


     console.log(respuestaErrorAbsoluto)


    const respuestaErrorRelativo = respuestaErrorAbsoluto / ValorVerdadero;
    const PorcentualRelativo = respuestaErrorRelativo * 100;
     console.log("El Error Absoluto es :", respuestaErrorAbsoluto , "El error Relativo es :", respuestaErrorRelativo, "Y el porcentual :" , PorcentualRelativo,"%"  )

    return ;
}





const CalculoNormalizacion = () => {


console.log(" F(B , t , n , M)");

    let base    = prompt("ingles la base");
    let mantisa = prompt("ingles la mantisa");
    let menor   = prompt("ingles el menor");
    let mayor   = prompt("ingles el mayor");

    base    = Number(base   );
    mantisa = Number(mantisa);
    menor   = Number(menor  );
    mayor   = Number(mayor  );

    console.log("f(", base ,  
    mantisa,
    menor  ,
    mayor ,")"   );


    
  CantidadFlotanteP = 2 * ( base - 1);
  CantidadFlotanteS = CantidadFlotanteP * (mayor - menor + 1);
  CantidadFlotanteT = CantidadFlotanteS * (base ** (mantisa -1));
  CantidadFlotanteC = CantidadFlotanteT + 1;
  
  console.log("la cantidad es :", CantidadFlotanteC);

   elementomayorP = (base ** mantisa) - 1;
   elementomayorS = elementomayorP / (base ** mantisa);
   elementomayorT = elementomayorS * ( base ** mayor);
   
   console.log("El elemento mayor es:", elementomayorT);

   elementomenorP = base ** (menor - 1)
   
   console.log("El elemento menor es:", elementomenorP);
   




/* // MAYOR
 
{
  const sci = elementomayorT.toExponential(mantisa - 1); // m * 10^e con 1<=m<10
  let [mStr, eStr] = sci.split('e');
  let m = Number(mStr), e = Number(eStr);

  // por si el redondeo llevó m a 10
  if (m >= 10) { m = 1; e += 1; }

  const mantisaDec = (m / 10).toFixed(mantisa); // 0.xxx con t cifras
  const expDec = e + 1;
  console.log(`El elemento mayor convertido a punto flotante (decimal) es: ${mantisaDec} * 10^${expDec} = ${elementomayorT}`);
}

// MENOR

{
  const sci = elementomenorP.toExponential(mantisa - 1);
  let [mStr, eStr] = sci.split('e');
  let m = Number(mStr), e = Number(eStr);

  if (m >= 10) { m = 1; e += 1; }

  const mantisaDec = (m / 10).toFixed(mantisa);
  const expDec = e + 1;
  console.log(`El elemento menor convertido a punto flotante (decimal) es: ${mantisaDec} * 10^${expDec} = ${elementomenorP}`);
}
 */






// Mayor 
let mantisaMayorStr = (elementomayorT / (base ** mayor)).toPrecision(mantisa);
console.log(`El elemento mayor convertido a punto flotante es: ${mantisaMayorStr} * ${base}^${mayor} = ${elementomayorT}`);

// Menor
let mantisaMenorStr = (elementomenorP / (base ** menor)).toPrecision(mantisa);
console.log(`El elemento menor convertido a punto flotante es: ${mantisaMenorStr} * ${base}^${menor} = ${elementomenorP}`);











  return;
}







const Organizador = () => {
 
    console.log(" Bienvenido a nuestro sistema para la teoria de errores y normalizacion");
    console.log("PRESIONE 1 , PARA COMENZAR :) Para errores");
    console.log("PRESIONE 2 , PARA COMENZAR :) Para normalizacion");

      let redireccion = prompt("Para poder calcular errores precione 1 o para normalizacion 2")
      redireccion = Number(redireccion);


    switch (redireccion) {
        case redireccion = 1:
            CalculoErrores();
            break;
    
        case redireccion = 2:
          CalculoNormalizacion();    
        break;

        case redireccion > 2:
            console.log("no presiono ni 1 o 2 , ponga bien porfa si no , lloro :( ");
            
    }



    return;
}
 


Organizador()