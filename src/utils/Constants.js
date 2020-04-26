class Constants
{
    static years;
    static getYears()
    {
        if (!this._years)
        {
            console.log('Years was null');
            let firstYear = 2018;
            this._years = new Array(2).fill({label: null}).map((item, id) => {
            return {label: id + firstYear, key: id.toString()}});
        }
        
        return this._years;
    }

    static _months;
    static getMonths()
    {
        if (!this._months)
        {
            let monthString = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
            this._months = new Array(12).fill({label: null}).map((item, id) => {
            return {label: monthString[id], key: id.toString()}});
        }

        return this._months;
    }

    static themeColor = '#ff0000';
    static themeYellowColor = '#f9c023';
    static themeWhiteColor = '#ffffff';
    static themeStatusBarColor = '#cc0000';

    static dateOptions = [{label: "Somewhere in a month", isSelected: false}, {label: 'I have specific dates', isSelected: false}];
    static types = [{label: "Wish", value: "Wish"}, {label: "Event", value: "Event"}, {label: 'Travel', value: 'Travel'}, {label: 'Help', value: 'Help'}];
    static numberInvitees = [{label: 'One', value: '1'}, {label: 'Two', value: '2'}, {label: 'Three', value: '3'}, {label: 'Four', value: '4'},
    {label: 'Five', value: '5'}, {label: 'Six', value: '6'}, {label: 'Seven', value: '7'}, {label: 'Eight', value: '8'},
    {label: 'Nine', value: '9'}, {label: 'Ten', value: '10'}, {label: 'More than 10 less than 20', value: 'Between 10 & 20'},
    {label: 'More than 20 less than 30', value: 'Between 20 & 30'}, {label: 'More than 30 less than 40', value: 'Between 30 & 40'}, 
    {label: 'More than 40 less than 50', value: 'Between 40 & 50'}, {label: 'More than 50', value: 'More than 50'}];
    static genderOptions = [{label: "Unisex", value: 'Unisex'}, {label: 'Female only', value: 'Female only'}, {label: 'Male only', value: 'Male only'}];
    static sharingOptions = [{label: "It's free", value: "It's free"}, {label: 'Invitee bear own cost', value: 'Invitee bear own cost'},
    {label: 'Will shared between invitees', value: 'Will shared between invitees'}, {label: 'Fixed cost', value: 'Fixed cost'}];
    static restrictOptions = [{label: "Anyone", isSelected: false}, {label: 'Only people from my Contacts', isSelected: false}];
    static locationOptions = [{label: 'Alipurduar', key: 'Alipurduar'}, { key: 'Bankura', label: "Bankura" },
    { key: 'Paschim Bardhaman', label: "Paschim Bardhaman" }, { key: 'Purba Bardhaman', label: "Purba Bardhaman" }, { key: 'Birbhum', label: "Birbhum" }, 
    { key: 'Cooch Behar', label: "Cooch Behar" }, { key: 'Darjeeling', label: "Darjeeling" }, { key: 'Uttar Dinajpur', label: "Uttar Dinajpur" }, 
    { key: 'Dakshin Dinajpur', label: "Dakshin Dinajpur" }, { key: 'Hooghly', label: "Hooghly" }, { key: 'Howrah', label: "Howrah" }, { key: 'Jalpaiguri', label: "Jalpaiguri" },
    { key: 'Jhargram', label: "Jhargram" }, { key: 'Kolkata', label: "Kolkata" }, { key: 'Kalimpong', label: "Kalimpong" }, { key: 'Malda', label: "Malda" }, 
    { key: 'Paschim Medinipur', label: "Paschim Medinipur" }, { key: 'Purba Medinipur', label: "Purba Medinipur" }, { key: 'Murshidabad', label: "Murshidabad" }, 
    { key: 'Nadia', label: "Nadia" }, { key: 'North 24 Parganas', label: "North 24 Parganas" }, { key: 'South 24 Parganas', label: "South 24 Parganas" }, { key: 'Purulia', label: "Purulia" },
    { key: 'West Bengal', label: "West Bengal (All)" }];
}

export default Constants;