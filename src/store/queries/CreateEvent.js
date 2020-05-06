const CreateEvent = `mutation CreateEvent(
    $authorId: ID!
    $authorName: String!
    $authorImage: String!
    $createdOn: String!
    $expiresOn: Int!
    $isDateSpecific: Boolean!
    $nameActivity: String
    $images: [String]!
    $numberInvitees: String!
    $costSharing: String!
    $sex: String!
    $type: String!
    $isLimitedToContacts: Boolean!
    $description: String!
    $startMonth: String!
    $startDate: String!
    $endDate: String!
    $locationOptions: [String]!
    $flagToFetchAll: String!
  ) {
    createEvent(input: {
        authorId: $authorId
        authorName: $authorName
        authorImage: $authorImage
        createdOn: $createdOn
        expiresOn: $expiresOn
        isDateSpecific: $isDateSpecific
        nameActivity: $nameActivity
        images: $images
        numberInvitees: $numberInvitees
        costSharing: $costSharing
        sex: $sex
        type: $type
        isLimitedToContacts: $isLimitedToContacts
        description: $description
        startMonth: $startMonth
        startDate: $startDate
        endDate: $endDate
        locationOptions: $locationOptions
        flagToFetchAll: $flagToFetchAll
      }) {
        id
      }
    }`;

    export default CreateEvent;