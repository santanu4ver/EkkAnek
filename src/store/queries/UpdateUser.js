const UpdateUser = `mutation UpdateUser(
    $id: ID!
    $name: String!
    $email: String!
    $mobile: String!
    $image: String!
    $isUpdated: Boolean!
) {
      updateUser(input:{
          id: $id
          name: $name
          email: $email
          mobile: $mobile
          image: $image
          isUpdated: $isUpdated
        })
      {
          id
          name
          email
          mobile
          image
          isUpdated
      }
}`;

export default UpdateUser;