const Backend_url = 'http://localhost:8080';
// const Backend_url = '/api';

export default async function FetchFunc(path, method, body) {
  return await fetch(`${Backend_url}` + path, {
    method: method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: body,
    credentials: 'include',
  })
    .catch(err => console.warn(err));
}

export async function FetchFuncImg(path, method, body) {
    return await fetch(`${Backend_url}` + path, {
      method: method,
      headers: {
        'Content-Type': 'image/jpeg',
      },
      body: body,
      credentials: 'include',
    })
      .catch(err => console.warn(err));
}

export async function FetchFuncFile(path, method, body) {
    return await fetch(`${Backend_url}` + path, {
      method: method,
      body: body,
      credentials: 'include',
    })
      .catch(err => console.warn(err));
}