const DeleteJoinee = `mutation DeleteJoinee(
  $ids: [ID!]
) {
    deleteJoinee(
        ids: $ids
    )
    {
        id
    }
}`;

export default DeleteJoinee;