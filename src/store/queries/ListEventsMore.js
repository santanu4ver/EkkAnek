const ListEventsMore = `query ListEvents(
  $flagToFetchAll: String!
  $expiresOn: Int!
  $limit: Int!
  $nextToken: String!
  ) {
  listEvents(
    flagToFetchAll: $flagToFetchAll
    expiresOn: $expiresOn
    limit: $limit
    nextToken: $nextToken
    ) {
    items {
      id
      authorId
      authorName
      authorImage
      isDateSpecific
      nameActivity
      images
      numberInvitees
      costSharing
      sex
      type
      isLimitedToContacts
      description
      startMonth
      startDate
      endDate
      locationOptions
    }
    nextToken
  }
}`;

export default ListEventsMore;