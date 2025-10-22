document.addEventListener('DOMContentLoaded', function() {
    // Máscara CPF
    const cpf = document.getElementById('cpf');
    if (cpf) {
        cpf.addEventListener('input', function() {
            let v = cpf.value.replace(/\D/g,'');
            v = v.replace(/(\d{3})(\d)/,'$1.$2');
            v = v.replace(/(\d{3})(\d)/,'$1.$2');
            v = v.replace(/(\d{3})(\d{1,2})$/,'$1-$2');
            cpf.value = v;
        });
    }
    // Máscara telefone
    const tel = document.getElementById('telefone');
    if (tel) {
        tel.addEventListener('input', function() {
            let v = tel.value.replace(/\D/g,'');
            v = v.replace(/^(\d{2})(\d)/g,"($1) $2");
            v = v.replace(/(\d{4,5})(\d{4})$/,"$1-$2");
            tel.value = v;
        });
    }
    // Máscara CEP
    const cep = document.getElementById('cep');
    if (cep) {
        cep.addEventListener('input', function() {
            let v = cep.value.replace(/\D/g,'');
            if(v.length > 5) v = v.replace(/^(\d{5})(\d)/,"$1-$2");
            cep.value = v;
        });
    }
    // Mensagem de sucesso ao enviar formulário
    const form = document.getElementById('formCadastro');
    if(form){
        form.addEventListener('submit', function(e){
            e.preventDefault();
            document.getElementById('mensagemSucesso').style.display = 'block';
            form.reset();
        });
    }
});