 document.addEventListener("DOMContentLoaded", function() {
      var input = document.getElementById("keyInput");
      var lastKey = document.getElementById("lastKey");
      var allKeys = document.getElementById("allKeys");

      
      input.addEventListener("keydown", function(event) {
        lastKey.textContent = event.key;           
        allKeys.textContent += event.key + " ";    
      });
    });