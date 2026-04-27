let grafico = null;

/* 🔹 CONVERTE R$ → número */
function parseMoeda(valor){
    if(!valor) return 0;
    return parseFloat(
        valor
        .replace(/\./g,'')
        .replace(',','.')
        .replace(/[^\d.-]/g,'')
    ) || 0;
}

/* 🔹 FORMATAÇÃO */
function formatarMoeda(el){
    let v = el.value.replace(/\D/g,'');
    if(!v){ el.value=''; return; }

    v = (parseFloat(v)/100).toFixed(2);
    el.value = v.replace('.',',');
}

/* 🔹 FORMATA SAÍDA */
function fmt(v){
    return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
}

/* 🔹 CALCULAR */
function calcular(e){
    e.preventDefault();

    let salario = parseMoeda(document.getElementById("salario").value);
    let dependentes = parseInt(document.getElementById("dependentes").value)||0;
    let descontos = parseMoeda(document.getElementById("descontos").value);

    let descDep = dependentes * 189.59;
    let totalDed = descDep + descontos;
    let simplificado = 607.20;

    let deducao = Math.max(totalDed, simplificado);

    let base = salario - deducao;

    let aliq=0, ded=0;

    if(base<=2428.80){ aliq=0; ded=0; }
    else if(base<=2826.65){ aliq=0.075; ded=182.16; }
    else if(base<=3751.05){ aliq=0.15; ded=394.16; }
    else if(base<=4664.68){ aliq=0.225; ded=675.49; }
    else { aliq=0.275; ded=908.73; }

    let imposto = Math.max((base*aliq)-ded,0);

    let liquido = salario - imposto - descontos;

    /* RESULTADO */
    document.getElementById("resultado").innerHTML = `
      <h2>Resultado</h2>
      <p>Imposto: ${fmt(imposto)}</p>
      <p>Líquido: ${fmt(liquido)}</p>
    `;

    /* TABELA */
    document.getElementById("tabela").style.display="table";
    document.getElementById("dadosTabela").innerHTML=`
      <tr><td>Bruto</td><td>${fmt(salario)}</td></tr>
      <tr><td>Imposto</td><td>${fmt(imposto)}</td></tr>
      <tr><td>Líquido</td><td>${fmt(liquido)}</td></tr>
    `;

    /* GRÁFICO */
    if(grafico) grafico.destroy();

    grafico = new Chart(document.getElementById("grafico"),{
        type:'pie',
        data:{
            labels:['Líquido','Imposto','Descontos'],
            datasets:[{
                data:[liquido, imposto, descontos],
                backgroundColor:['#4CAF50','#F44336','#FF9800']
            }]
        }
    });
}
