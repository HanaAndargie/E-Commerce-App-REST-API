const jwt = require("jsonwebtoken");


const verifyToken = (req, res, next) => {
    // Assuming the token is passed in the custom 'token' header in the format "Bearer <token>"
    const authHeader = req.headers.token;

    if (authHeader) {
        // Split the header value to extract the token part
        const token = authHeader.split(" ")[1];

        // Verify the token using the secret from environment variables
        jwt.verify(token, process.env.JWT_SEC, (err, user) => {
            if (err) return res.status(403).json("Token is not valid!");

            // Attach the decoded user payload to the request object
            req.user = user;
            next(); // Proceed to the next middleware or route handler
        })


    } else {
        return res.status(401).json("You are not authenticated!");
    }
}

// Corrected Spelling: verifyTokenAndAuthorization
const verifyTokenAndAuthorization = (req, res, next) => {
    verifyToken(req, res, () => {
        // Check if the user is the owner (by ID) OR an Admin
        if (req.user.id === req.params.id || req.user.isAdmin) {
            next();
        } else {
            res.status(403).json("You are not allowed to do that!");
        }
    });
}

// Corrected Spelling: verifyTokenAndAdmin
const verifyTokenAndAdmin = (req, res, next) => {
    verifyToken(req, res, () => {
        // Check if the user is an Admin
        if (req.user.isAdmin) {
            next();
        } else {
            res.status(403).json("You are not allowed to do that!");
        }
    });
}

module.exports = { verifyToken, verifyTokenAndAuthorization, verifyTokenAndAdmin };