import { readData } from "./utils";

export function prepareFormDataFromObject(obj) {
    let formdata = new FormData();
    for (let key in obj) {
        formdata.append(key, obj[key]);
    }

    return formdata;
}

export function prepareURLenCodedFromObject(obj) {
    let formdata = new URLSearchParams();
    for (let key in obj) {
        formdata.append(key, obj[key]);
    }

    return formdata;
}

export function prepareJsonBody(data) {
    return JSON.stringify(data);
}

export async function sendPostRequest(url, obj) {
    let response = await fetch(url, {
        method: "POST",
        cache: "no-cache",
        headers: {
            "Content-Type": "application/json",
        },
        body: prepareJsonBody(obj),
    });

    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}

export async function sendGetRequest(url, params = {}) {
    // console.log({
    //   url: url,
    //   params: params,
    // });
    if (Object.keys(params).length != 0) {
        let queryString = new URLSearchParams(params);
        url += "?" + queryString.toString();
    }

    let response = await fetch(url, {
        method: "GET",
        cache: "no-cache",
        headers: {
            "Accept-Language": "en",
        },
    });

    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}

export async function sendAuthorizeGetRequest(url, params = {}) {
    const token = await readData("token");

    if (Object.keys(params).length != 0) {
        let queryString = new URLSearchParams(params);
        url += "?" + queryString.toString();
    }

    let response = await fetch(url, {
        method: "GET",
        cache: "no-cache",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    console.log(url, "==url");
    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}

export async function sendAuthorizePostRequest(url, obj) {
    const token = await readData("token");

    let response = await fetch(url, {
        method: "POST",
        body: prepareJsonBody(obj),
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });

    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}
export async function sendAuthorizePatchRequest(url, obj) {
    const token = await readData("token");

    let response = await fetch(url, {
        method: "PATCH",
        body: prepareJsonBody(obj),
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });

    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}

export async function sendPostFormData(url, obj) {
    console.log({
        url: url,
        obj: obj
    });
    let response = await fetch(url, {
        method: "POST",
        cache: "no-cache",
        body: prepareFormDataFromObject(obj),
    });

    let data = await response.json();

    // if (!response.ok) {
    //     const errorMessage = data.status;
    //     const errorDetails = data.errors;
    //     throw new ValidationError(errorMessage, errorDetails);
    // }
    return data;
}

export async function sendPostURLencoded(url, obj) {
    // console.log("calledS");
    let response = await fetch(url, {
        method: "POST",
        cache: "no-cache",
        body: prepareURLenCodedFromObject(obj),
    });

    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}

export async function sendAuthPostFormData(url, obj) {
    console.log(url, obj);
    const token = await readData("token");
    let response = await fetch(url, {
        method: "POST",
        cache: "no-cache",
        body: prepareFormDataFromObject(obj),
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    let data = await response.json();
    console.log(response,"<===========data data data tdat");
    // if (!response.ok) {
    //     throw new ValidationError(data.message, data.errors);
    // }
    return data;
}

export async function AuthPostFormData(url, obj) {
    console.log(url, obj);
    const token = await readData("token");
    let response = await fetch(url, {
        method: "POST",
        cache: "no-cache",
        body: obj,
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}

export async function sendAuthPostURLencoded(url, obj) {
    const token = await readData("token");
    // console.log("calledS");
    let response = await fetch(url, {
        method: "POST",
        cache: "no-cache",
        body: prepareURLenCodedFromObject(obj),
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}

export async function sendPatchURLencoded(url, obj) {

    let response = await fetch(url, {
        method: "PATCH",
        cache: "no-cache",
        body: prepareURLenCodedFromObject(obj),
    });

    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}
export async function sendPatchURLencodedAuthorize(url, obj) {
    const token = await readData("token");
    let response = await fetch(url, {
        method: "PATCH",
        cache: "no-cache",
        body: prepareFormDataFromObject(obj),
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}

export async function sendDeleteURLencoded(url, obj) {
    let response = await fetch(url, {
        method: "DELETE",
        cache: "no-cache",
        body: prepareURLenCodedFromObject(obj),
    });

    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}

export async function sendAuthorizePostFormData(url, obj) {
    const token = await readData("token");

    let response = await fetch(url, {
        method: "POST",
        body: prepareFormDataFromObject(obj),
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}
export async function sendAuthorizePatchFormData(url, obj) {
    const token = await readData("token");

    let response = await fetch(url, {
        method: "PATCH",
        body: prepareFormDataFromObject(obj),
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}
export async function sendAuthorizePatchUrlencoded(url, obj) {
    const token = await readData("token");

    let response = await fetch(url, {
        method: "PATCH",
        body: prepareURLenCodedFromObject(obj),
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    let data = await response.json();

    if (!response.ok) {
        throw new ValidationError(data.message, data.errors);
    }

    return data;
}
export function isObjectEmpty(obj) {
    return Object.keys(obj).length === 0;
}

export class ValidationError extends Error {
    constructor(message, errors = {}) {
        super(message);
        this.name = "ValidationError";
        this.messages = errors;
    }
}
