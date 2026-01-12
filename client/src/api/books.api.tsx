import { http } from "./http";

export function getBooks() {
  return http("/books",{});
}


export function createBook(data: {
  title: string;
  author: string;
}) {
  return http("/books", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateBook(id: number, data: any) {
  return http(`/books/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteBook(id: number) {

  return http(`/books/${id}`, {
    method: "DELETE",
  });
}
