<script>
    const botao = document.querySelector("button");
    botao.addEventListener("clik",botaoClicado);

    function botaoClicado(){
    console.log("fui clicado");
    let texto = botao.querySelector("span");
    texto.textContent++;
        
    }
</script>
