import { getDatabase, ref, push, onValue, serverTimestamp, child, get, update, remove, set } from 'firebase/database';
import {app} from '../config/firebaseConfig';
import {auth, storage} from '../config/firebaseConfig';

//grazina nuoroda i vieta kurioje saugomi visi vartotoju skelbimai
function adsRef() {
    if (!app.options.databaseURL) {
        throw new Error('No Firebase Realtime Database in .env.');
    }

    return ref(getDatabase(app), 'ads');
}
//upload one picture to Cloudinary
const uploadPicture = async (image) => {

    const cloudName = process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    const formData = new FormData(); 

    formData.append('file', {
        uri: image.uri,
        type: image.mimeType || 'image/jpeg',
        name: image.fileName || 'image.jpg',
    });
    formData.append('upload_preset', uploadPreset);

    const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
            method: 'POST',
            body: formData,
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error (result.error?.message || 'Image upload failed.');
    }

    return result.secure_url;
}

//sukuria nauja irasa prisijungusiam vartotojui
export const createAd = async (
    name,
    category,
    price,
    description,
    pictures,
) => {

    const user = auth.currentUser;
    if (!user) {
        throw new Error('Log in first.');
    }

    if (!name.trim() || name.trim().length > 100) {
        throw new Error('Ad name should be less than 100 symbols.');
    }

    if (!['Books', 'Clothes', 'Furniture'].includes(category)) {
        throw new Error('Invalid category.');
    }

    if (!Number.isFinite(price) || price <= 0 ) {
        throw new Error('Invalid price.');
    }

    if (!description.trim()) {
        throw new Error('Description is required.');
    }

    if (!pictures || pictures.length > 5) {
        throw new Error('At least 1 picture is required, 5 max.');
    }

    //unique ID
    const adRef = push(adsRef());

    //upload pictures
    const imageUrls = await Promise.all(
        pictures.map(picture => uploadPicture(picture))
    );

        //save ad info in firebase
        await set(adRef, {
            name: name.trim(),
            category: category,
            price: price,
            description: description.trim(),
            pictures: imageUrls,
            userId: user.uid,
            sellerEmail: user.email || '',
            createdAt: serverTimestamp(),
        });
        return adRef.key;
}