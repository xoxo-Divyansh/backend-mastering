$[algorithm]$[cost]$[salt][hash]

2 chars hash algorithm identifier prefix. "$2a$" or "$2b$" indicates BCrypt
Cost-factor (n). Represents the exponent used to determine how many iterations 2^n
16-byte (128-bit) salt, base64 encoded to 22 characters
24-byte (192-bit) hash, base64 encoded to 31 characters
Example:

$2b$10$nOUIs5kJ7naTuTFkBy1veuK0kSxUFXfuaOKdOKf9xYT0KKIGSJwFa
 |  |  |                     |
 |  |  |                     hash-value = K0kSxUFXfuaOKdOKf9xYT0KKIGSJwFa
 |  |  |
 |  |  salt = nOUIs5kJ7naTuTFkBy1veu
 |  |
 |  cost-factor => 10 = 2^10 rounds
 |
 hash-algorithm identifier => 2b = BCrypt








 Yeh string ek BCrypt hashed password ka format ko dikhata hai, jismein 4 alag-alag parts hote hain jo is tarah se kaam karte hain:
- Algorithm Identifier
- Pehle 2 characters hote hain, jaise "$2a$" ya "$2b$".
- Yeh batata hai ki hashing ke liye kaunsa algorithm use ho raha hai.
- Example mein "$2b$" matlab BCrypt algorithm ka version 2b use ho raha hai.
- Cost Factor
- Iske baad aata hai ek number, jaise 10.
- Yeh number exponent (n) hota hai, jiska matlab hai ki hashing process mein iterations 2^n bar chalengi.
- Yani 10 matlab 2^10 (1024) rounds, jo security badhaane ke liye hashing ko dheere kar dete hain.
- Salt
- Agla part hota hai 22 characters ka salt.
- Salt ek random value hoti hai jo password ke sath milti hai taaki agar do users ka password same ho, tab bhi unka hash alag ho.
- Hash
- Baaki bacha hua part (lagbhag 31 characters) actual hash value hai.
- Yeh woh final output hai jo aapke password, salt, aur cost factor ko combine kar ke generate hota hai.
Example ko samjhae:
$2b$10$nOUIs5kJ7naTuTFkBy1veuK0kSxUFXfuaOKdOKf9xYT0KKIGSJwFa
- $2b$: BCrypt algorithm variant 2b.
- 10: Cost factor, yani 2^10 rounds hashing ke liye.
- nOUIs5kJ7naTuTFkBy1veu: 22-character ka salt.
- K0kSxUFXfuaOKdOKf9xYT0KKIGSJwFa: 31-character ka hash value.
Is pure process ka maksad yeh hota hai ki password ko secure banaya ja sake, taki koi bhi brute force attack se asani se password guess na kar sake.
