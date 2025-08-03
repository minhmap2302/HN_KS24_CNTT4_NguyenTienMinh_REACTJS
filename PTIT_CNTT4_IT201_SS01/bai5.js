const response = {
    data: {
        id: 1,
        title: "Destructuring in Javascript",
        author: {
            name: "DEV",
            email: "Dev@gmail.com",
        },
    },
};

const { title, author } = response.data;
const { name: authorName, email: authorEmail } = author;
console.log(("Tiêu đề: ",title));
console.log("Tên tác giả: ", authorName);
console.log("Email tác giả: ", authorEmail);


