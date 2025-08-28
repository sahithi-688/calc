const input = document.getElementById('number')
function append(a){
    input.value += a
}
function cleared(){
    input.value = ""
    // input.value=0
}
function calculate(){
    try{
      input.value=eval(input.value)  
    } catch{
        input.value = 'ERROR';
        
        

    }
}