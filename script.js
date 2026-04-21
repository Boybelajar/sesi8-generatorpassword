let passwordLength = document.getElementById('passwordLength') // 📏 Ambil input panjang password
let password = document.getElementById('password')             // 📝 Ambil input hasil password  
let saveButton = document.getElementById('saveButton')         // 💾 Ambil tombol save (HARUS <a> tag!)

function generatePassword(len){                                // 🏭 Fungsi: buat password random
    const lowerAlpabeth = "abcdefghijklmnopqrstuvwxyz"           // Karakter: huruf kecil (26)
    const upperAlpabeth = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"          // Karakter: huruf besar (26)    
    const numeric = "0123456789"                              // Karakter: angka (10)
    const symbol = "!@#$%^&*()_?><:{}[]"                      // Karakter: simbol (12)

    const data = lowerAlpabeth + upperAlpabeth + numeric + symbol; // Gabung semua = 74 karakter pool
    let generator ='';                                         // Hasil password kosong
    
    for(let index = 0; index < len; index++){                  // 🔄 Loop sebanyak 'len' kali
        generator += data[~~(Math.random() * data.length)];    // Random 1 karakter: Math.random()*74 → ~~() → ambil char
    }
return generator                                             // ⏎ Return password jadi
}

function getPassword(){                                      // 🎯 Fungsi: trigger generate password

    const newPassword = generatePassword(passwordLength.value) // 1. Ambil panjang → generate password
    password.value = newPassword                              // 2. Tampilkan di input
    alert('password has been generated')                      // 3. Konfirmasi user
}

function savePassword(){                                     // 💾 Fungsi: download password ke txt
    document.title = password.value                          // 1. Ubah title browser jadi password
    
    saveButton.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(`password saya: ${document.title}`)) // 2. Buat URL data download
    saveButton.setAttribute('download', 'password.txt')      // 3. Set nama file .txt
    
    alert('password has been saved')                         // 4. Konfirmasi (TAMBAHAN: saveButton.click() biar auto download)
}