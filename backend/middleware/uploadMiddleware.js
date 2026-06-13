import multer from 'multer';
import path from 'path';


//this fun is for handling file uploads using multer middleware.
//  It defines the storage location and filename for the uploaded files, 
// as well as a file filter to restrict the types of files that can be uploaded. for example, it only allows JPEG, JPG and PNG files to be uploaded. 
// The uploaded files will be stored in the 'uploads' folder in the root directory of the project.

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, "uploads/");
    },
    filename(req, file, cb) {
        const ext=path.extname(file.originalname);
        
        const sessionId=req.params.id || 'unknown';
        cb(null, `${sessionId}-${Date.now()}${ext}`);
    },
}); 

//this fun is for filtering the uploaded files based on their mimetype. 
// It checks if the mimetype of the uploaded file is in the allowedFileTypes array, which contains the allowed mimetypes for the uploaded files.
//  If the mimetype is allowed, it calls the callback function with null and true to indicate that the file is valid. 
// If the mimetype is not allowed, it calls the callback function with an error message and false to indicate that the file is invalid.


const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("audio/") || file.mimetype === "application/octet-stream") {//application/octet-stream is for wav files which are not recognized as audio files by multer
        cb(null, true);
    } else {
        cb(new Error("Not an audio file"), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 1024 * 1024 * 10 },//10MB 
});

const uploadSingleAudio = upload.single("audioFile");
export { uploadSingleAudio };