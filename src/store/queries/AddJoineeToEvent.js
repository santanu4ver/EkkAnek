const AddJoineeToEvent = `mutation AddJoineeToEvent(
  $eventId: ID!
  $authorId: ID!
  $authorName: String!
  $authorImage: String!
) {
      addJoineeToEvent(
        eventId: $eventId
        authorId: $authorId
        authorName: $authorName
        authorImage: $authorImage
      )
      {
        eventId
        authorId
        authorName
        authorImage
        id
      }
}`;

export default AddJoineeToEvent;