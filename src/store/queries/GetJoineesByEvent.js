const GetJoineesByEvent = `query GetJoineesByEvent(
  $eventId: ID!
  ) {
  getJoineesByEvent(
    eventId: $eventId
    ) {
    items {
        eventId
        id
        authorId
        authorName
        authorImage
        }
    }
}`;
  
export default GetJoineesByEvent;