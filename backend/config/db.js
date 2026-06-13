import mongoose from 'mongoose'


const connectDB = async () => {//async  arrow connection
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI)// async is paired with await
        console.log(`MongoDB Connected: ${conn.connection.host}`)
    } catch (error) {//errorhandling
        console.log(error)
        process.exit(1)
    }
}

export default connectDB
