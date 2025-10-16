
require('dotenv').config();
// Global configuation object
const configurations = {
    ConnectionStrings: {
        MongoDB: process.env.CONNECTION_STRING_MONGODB
    }
};

// Export the configuration object for use in other files
module.exports = configurations;