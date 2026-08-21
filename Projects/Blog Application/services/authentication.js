const jwt = require("jsonwebtoken");

const secret = "$uperMan@123";

function createTokenForUser(user) {
    const payload = {
        _id: user._id,
        email: user.email,
        profileImageURL: user.profileImageURL,
        role: user.role,
    };

    const token = jwt.sign(payload, secret);
    return token;
};

function validateToken(token) {

    const payload = jwt.verify(token, secret);   
      return payload;
      
    //Haan, agar token valid hai to jwt.verify(token, secret) usi payload ka data return karta hai jo tumne jwt.sign(payload, secret) ke time diya tha.
// ❗ Lekin technically wahi original object return nahi hota, balki token ke andar stored payload ko decode karke ek naya JavaScript object return hota hai.
};

module.exports = {
    createTokenForUser,
    validateToken,
}