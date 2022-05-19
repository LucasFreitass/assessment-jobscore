const { resolve } = require('path')
const path = require('path')

const isDevelopment = process.env.NODE_ENV !== 'production'; 
module.exports = {   
    mode: isDevelopment ? 'development' : 'production',
    devtool: isDevelopment ? 'eval-source-map' : 'soucer-map',
    entry: path.resolve(__dirname, 'src', 'index.ts'), 
    output: {
        path: path.resolve(__dirname, 'dist'),  
        filename: 'bundle.js' 
    },
    target: "node",
    resolve: {
        extensions: ['.js','.ts'],
    },
    module: { 
        rules: [ 
            { 
                test: /\.(j|t)s$/,       
                exclude: /node_modules/,
                use: {
                   loader: 'babel-loader',
                },
            },
        ],
    }
};