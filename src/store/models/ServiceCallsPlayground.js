import {observable, computed, action, createTransformer} from 'mobx';
import { persist } from 'mobx-persist';
import _ from 'lodash';
import { API, graphqlOperation, Storage } from 'aws-amplify';
import { AsyncStorage } from "react-native"
import FetchBlob from 'rn-fetch-blob';
import CreateUser from '../queries/CreateUser';
import UpdateUser from '../queries/UpdateUser';
import GetUserByEmail from '../queries/GetUserByEmail';
import CreateEvent from '../queries/CreateEvent';
import ListEvents from '../queries/ListEvents';
import ListEventsMore from '../queries/ListEventsMore';
import CommentOnEvent from '../queries/CommentOnEvent';
import GetCommentsByEvent from '../queries/GetCommentsByEvent';
import AddJoineeToEvent from '../queries/AddJoineeToEvent';
import GetJoineesByEvent from '../queries/GetJoineesByEvent';
import DeleteJoinee from '../queries/DeleteJoinee';
import Utils from '../../utils/Utils';
import RNSimpleCrypto from 'react-native-simple-crypto';

export default class ServiceCallsPlayground
{
    @persist @observable apiKeysStore;
    @observable client = null;
    @observable isNewUserAddedToDb = null;
    @observable isLoggedIn = null;
    @observable loggedInUserDetails = null;

    constructor(apiStore)
    {
        this.apiKeysStore = apiStore;
    }

    @action async createNewUser(name, email, mobile, image, isUpdated)
    {
        try 
        {
            const newUser = await API.graphql(graphqlOperation(CreateUser, {name: name, email: email, mobile: mobile, image: image, isUpdated: isUpdated}));
            if (newUser) this.setUserAddedToDb();
        }
        catch (err) 
        {
            console.log('error while create user: ', err);
        }
    }

    @action async updateUser(data)
    {
        try 
        {
            const updatedUser = await API.graphql(graphqlOperation(UpdateUser, {id: data.id, name: data.name, email: data.email, mobile: data.mobile, image: data.image, isUpdated: data.isUpdated}));
            this.setFetchedUserByEmail(updatedUser.data.updateUser);
            return updatedUser;
        }
        catch (err) 
        {
            console.log('error while create user: ', err);
            return null;
        }
    }

    @action async createNewEvent(data)
    {
        try
        {
            const newEvent = await API.graphql(graphqlOperation(CreateEvent, {
                authorId: data.authorId,
                authorName: data.authorName,
                authorImage: data.authorImage,
                createdOn: data.createdOn,
                expiresOn: Number(data.expiresOn),
                isDateSpecific: data.isDateSpecific,
                nameActivity: data.nameActivity,
                images: data.images,
                numberInvitees: data.numberInvitees,
                costSharing: data.costSharing,
                sex: data.sex,
                type: data.type,
                isLimitedToContacts: data.isLimitedToContacts,
                description: data.description,
                startMonth: data.startMonth,
                startDate: data.startDate,
                endDate: data.endDate,
                locationOptions: data.locationOptions,
                flagToFetchAll: 'true'
                }));
            return newEvent;
        }
        catch (err) 
        {
            console.log('error while create event: ', err);
            return null;
        }
    }

    @action async getUserByEmail(email)
    {
        try 
        {
            const fetchedUser = await API.graphql(graphqlOperation(GetUserByEmail, {email: email}));
            if (fetchedUser) this.setFetchedUserByEmail(fetchedUser.data.getUserByEmail.items[0]);
            return fetchedUser;
        }
        catch (err) 
        {
            console.log('error while get user by email: ', err);
            return null;
        }
    }

    @action async uploadImages(files)
    {
        var returnedList = [];
        try
        {
            for (let file of files)
            {
                let timestamp = (Date.now() / 1000 | 0).toString();
                let api_secret = '-api-secret-';
                let hash_string = 'timestamp=' + timestamp + api_secret;
                const signature = await RNSimpleCrypto.SHA.sha1(hash_string);
                console.log("SHA1 hash", signature);

                // TODO: try this for a signed upload where we can use
                // TODO: {name: 'return_delete_token', data: '1'}; https://gist.github.com/cmcewen/b1ea2464aa88ae32be17
                const imageObj = await FetchBlob.fetch('POST', 'https://api.cloudinary.com/v1_1/ekkanek/image/upload', {
                        'Content-Type': 'multipart/form-data'
                    }, [
                        {name: 'file', filename: file.data, type: file.mime, data: file.data},
                        {name: 'upload_preset', data: this.apiKeysStore.cloudinary_key},
                        {name: 'timestamp', data: timestamp},
                        {name: 'signature', data: signature},
                        {name: 'return_delete_token', data: '1'}
                    ]);
                if (imageObj) returnedList.push(imageObj);
            }

            return returnedList;
        }
        catch (err) 
        {
            console.log('error while uploading image: ', err);
        }
    }

    @action async getPostings()
    {
        try 
        {
            const expiresOn = Number(Utils.getEpochDate(false, true));
            console.log('sending postings', expiresOn);
            const postings = await API.graphql(graphqlOperation(ListEvents, {
                flagToFetchAll: 'true', 
                expiresOn: expiresOn, 
                limit: 10}));
                console.log(postings);
            return postings;
        }
        catch (err) 
        {
            console.log('error while postings list: ', err);
            return null;
        }
    }

    @action async getMorePostings(nextToken)
    {
        try 
        {
            const postings = await API.graphql(graphqlOperation(ListEventsMore, {
                flagToFetchAll: 'true', 
                expiresOn: Number(Utils.getEpochDate(false, true)),
                limit: 10, 
                nextToken: nextToken}));
            return postings;
        }
        catch (err) 
        {
            console.log('error while more postings list: ', err);
            return null;
        }
    }

    @action async commentOnEvent(data)
    {
        try 
        {
            const newComment = await API.graphql(graphqlOperation(CommentOnEvent, {
                eventId: data.eventId,
                content: data.content, 
                createdAt: data.createdAt, 
                authorId: data.authorId, 
                authorName: data.authorName, 
                authorImage: data.authorImage
            }));
            return newComment;
        }
        catch (err) 
        {
            console.log('error while posting new comment: ', err);
            return null;
        }
    }

    @action async getCommentsByEvent(eventId)
    {
        try 
        {
            const comments = await API.graphql(graphqlOperation(GetCommentsByEvent, {
                eventId: eventId
            }));
            return comments;
        }
        catch (err) 
        {
            console.log('error while accessing comments by event: ', err);
            return null;
        }
    }

    @action async addJoineeToEvent(data)
    {
        try 
        {
            const newJoinee = await API.graphql(graphqlOperation(AddJoineeToEvent, {
                eventId: data.eventId,
                authorId: data.authorId,
                authorName: data.authorName,
                authorImage: data.authorImage
            }));
            return newJoinee;
        }
        catch (err) 
        {
            console.log('error while adding as new joinee: ', err);
            return null;
        }
    }

    @action async getJoineesByEvent(eventId)
    {
        try 
        {
            const joinees = await API.graphql(graphqlOperation(GetJoineesByEvent, {
                eventId: eventId
            }));
            return joinees;
        }
        catch (err) 
        {
            console.log('error while accessing joinees by event: ', err);
            return null;
        }
    }

    @action async deleteJoinee(ids)
    {
        try 
        {
            const deletions = await API.graphql(graphqlOperation(DeleteJoinee, {
                ids: ids
            }));
            return deletions;
        }
        catch (err) 
        {
            console.log('error while deleting joinees: ', err);
            return null;
        }
    }

    setUserAddedToDb()
    {
        this.isNewUserAddedToDb = true;
    }

    setFetchedUserByEmail(user)
    {
        if (user)
        {
            this.loggedInUserDetails = user;
            AsyncStorage.setItem('@EkkAnekStorage:loggedInUser', user ? JSON.stringify(user) : '');
        }

        if ((user != null) != this.isLoggedIn) 
        {
            this.isLoggedIn = (user != null);
        }
    }
}