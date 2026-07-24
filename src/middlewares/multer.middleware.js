import multer from "multer";

const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null,"../public/avatars")
    },
    filename: function(req,file,cb){
        const uniqueSuffix = Date.now() 
        const fileExtension = file.originalname.split(".").pop();
        const fileName = `${file.fieldname}-${uniqueSuffix}.${fileExtension}`;
        cb(null,fileName);
    }
});

export const upload = multer({storage, limits:{fileSize: 1*1000*1000,}});























































































