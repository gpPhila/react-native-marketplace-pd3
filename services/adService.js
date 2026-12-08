import { getDatabase, ref, push, onValue, serverTimestamp, child, get, update, remove, set } from 'firebase/database';
import {auth, storage} from '../config/firebaseConfig';
import {rtdb} from '../config/firebaseConfig';

//grazina nuoroda i vieta kurioje saugomi visi vartotoju skelbimai
function adsRef() {
    return ref(rtdb, 'ads');
}
//upload one picture to Cloudinary
const uploadPicture = async (image) => {

    const cloudName = process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!image.base64) {
        throw new Error('Image Base64 data is missing.');
    }
    const formData = new FormData(); 

    const mimeType = image.mimeType || 'image/jpeg';
    const imageData = `data:${mimeType};base64,${image.base64}`;

    console.log('IMAGE INFO:', {
    uri: image.uri,
    mimeType: image.mimeType,
    fileName: image.fileName,
    hasBase64: !!image.base64,
    base64Length: image.base64?.length,
    base64Start: image.base64?.substring(0, 30),
    });

    formData.append('file', imageData);
    formData.append('upload_preset', uploadPreset);

    //upload to Cloudinary
    const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
            method: 'POST',
            body: formData,
        }
    );

    const result = await response.json();

    if (!response.ok) {
        console.log('CLOUDINARY ERROR:', result);
        throw new Error (JSON.stringify(result));
    }

    return result.secure_url;
}

//sukuria nauja irasa prisijungusiam vartotojui
export const createAd = async (
    {name,
    category,
    price,
    description,
    pictures,}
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

    if (!pictures || pictures.length < 1 || pictures.length > 5) {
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

async function ownAdRef(id) {
     if (!auth.currentUser) {
        throw new Error('Log in first.');
    }

    //reference too a specific ad
    const adRef = child(adsRef(), id);

    //retrieve ad from firebase
    const snapshot = await get(adRef);

    //check whether it exists and belongs to a current user

    if (!snapshot.exists() ||
        snapshot.val().userId !== auth.currentUser.uid
    ) {
        throw new Error('You can only modify your own ads.');
    }

    return adRef;
}

export const subscribeToAds = (onAds, onError) => {
    return onValue(adsRef(), (snapshot) => {
        const ads = [];
        snapshot.forEach((child) => {
            ads.push({ ...child.val(), id: child.key})
        });
        onAds(ads.reverse());
    }, onError);
}

export const updateAd = async (id, {
    name,
    category,
    price,
    description,
    pictures,
}) => {

    const adRef = await ownAdRef(id);
    const imageUrls = await Promise.all(
        pictures.map(picture =>
            typeof picture === 'string'
                ? picture
                : uploadPicture(picture)
        )
    );
    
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

    if (!pictures || pictures.length < 1 || pictures.length > 5) {
        throw new Error('At least 1 picture is required, 5 max.');
    }

    await update(adRef, {
        name: name.trim(),
        category,
        price,
        description: description.trim(),
        pictures: imageUrls,
    });
}

export const deleteAd = async (id) => {
    const adRef = await ownAdRef(id);

    await remove(adRef);
}