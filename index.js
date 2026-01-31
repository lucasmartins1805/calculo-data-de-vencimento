const prazoum = document.getElementById('prazoum')
const prazodois = document.getElementById('prazodois')
const prazotres = document.getElementById('prazotres')
const prazoquatro = document.getElementById('prazoquatro')
const prazocinco = document.getElementById('prazocinco')
const prazoseis = document.getElementById('prazoseis')
const prazosete = document.getElementById('prazosete')
const prazooito = document.getElementById('prazooito')
const datafatu  = document.getElementById('datafaturamento')


function verificarPrazo() {

    const dataBase = datafatu.value;
    
    // Se não houver data de faturamento, não faz nada
    if (!dataBase) return alert("Preencha a data de faturamento");

    // Criamos um array com os IDs dos campos de "prazo" e seus respectivos "vencimentos"
   //se adicionar mais prazos colocar aqui
    const campos = [
        { prazo: 'prazoum', venc: 'primeirovenc' },
        { prazo: 'prazodois', venc: 'segundovenc' },
        { prazo: 'prazotres', venc: 'terceirovenc' },
        { prazo: 'prazoquatro', venc: 'quartovenc' },
        { prazo: 'prazocinco', venc: 'quintovenc' },
        { prazo: 'prazoseis', venc: 'sextovenc' },
        { prazo: 'prazosete', venc: 'setimovenc' },
        { prazo: 'prazooito', venc: 'oitavovenc' }
    ];

    campos.forEach(item => {
        const inputPrazo = document.getElementById(item.prazo);
        const inputVenc = document.getElementById(item.venc);
        const dias = Number(inputPrazo.value);

        if (dias > 0) {
            // Criamos a data tratando o fuso horário local
            let dataCalculada = new Date(dataBase + 'T00:00:00');
            dataCalculada.setDate(dataCalculada.getDate() + dias);

           // --- MÁGICA PARA INVERTER A DATA ---
            const dia = String(dataCalculada.getDate()).padStart(2, '0');
            const mes = String(dataCalculada.getMonth() + 1).padStart(2, '0');
            const ano = dataCalculada.getFullYear();

            const dataBrasil = `${dia}/${mes}/${ano}`;
            
            // Se o seu input for type="text", isso funcionará perfeitamente:
            inputVenc.value = dataBrasil;
            
            // Se for um elemento de texto (ex: <span>), use:
            // inputVenc.innerText = dataBrasil;
        } else {
            inputVenc.value = "";
        }
    });
    };
 // Faz o cálculo toda vez que mudar a data de faturamento ou qualquer prazo
[datafatu, prazoum, prazodois, prazotres, prazoquatro, prazocinco, prazoseis,prazosete,prazooito].forEach(el => {
    el.addEventListener('input', verificarPrazo);
})