const GetUserByEmail = `query GetUserByEmail(
  $email: String!
) {
      getUserByEmail(email:$email)
      {
        items
        {
            id
            name
            email
            image
            mobile
            isUpdated
          }
      }
}`;

export default GetUserByEmail;