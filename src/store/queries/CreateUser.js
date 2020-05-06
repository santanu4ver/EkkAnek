const CreateUser = `mutation CreateUser(
  $name: String!
  $email: String!
  $mobile: String!
  $image: String!
  $isUpdated: Boolean!
) {
      createUser(input:{name:$name email:$email mobile:$mobile image:$image isUpdated:$isUpdated})
      {
          id
          name
          email
          mobile
          image
          isUpdated
      }
}`;

export default CreateUser;