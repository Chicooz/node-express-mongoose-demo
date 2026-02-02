
[![Build Status](https://img.shields.io/travis/madhums/node-express-mongoose-demo.svg?style=flat)](https://travis-ci.org/madhums/node-express-mongoose-demo)
[![Dependencies](https://img.shields.io/david/madhums/node-express-mongoose-demo.svg?style=flat)](https://david-dm.org/madhums/node-express-mongoose-demo)
[![Code climate](http://img.shields.io/codeclimate/github/madhums/node-express-mongoose-demo.svg?style=flat)](https://codeclimate.com/github/madhums/node-express-mongoose-demo)
[![Greenkeeper badge](https://badges.greenkeeper.io/madhums/node-express-mongoose-demo.svg)](https://greenkeeper.io/)
[![Join Gitter Chat](https://img.shields.io/badge/gitter-join%20chat%20%E2%86%92-brightgreen.svg?style=flat)](https://gitter.im/madhums/node-express-mongoose-demo?utm_source=badge&utm_medium=badge&utm_campaign=pr-badge&utm_content=badge)
[![Gittip](https://img.shields.io/gratipay/madhums.svg?style=flat)](https://www.gratipay.com/madhums/)

# Nodejs Express Mongoose Demo

This is a demo node.js application illustrating various features used in everyday web development, with a fine touch of best practices. The demo app is a blog application where users (signing up using facebook, twitter, github and simple registrations) can create an article, delete an article and add comments on the article.

## Boilerplate

Want to build something from scratch? use the [boilerplate](https://github.com/madhums/node-express-mongoose)

* Checkout the [apps that are built using this approach](https://github.com/madhums/node-express-mongoose/wiki/Apps-built-using-this-approach)
* The [wiki](https://github.com/madhums/node-express-mongoose/wiki) is wip, it has some information about the way application is setup.

## Requirements

* [NodeJs](http://nodejs.org) >= 6.x 
* [mongodb](http://mongodb.org)
* ~~[imagemagick](http://www.imagemagick.org/script/index.php)~~

## Install

```sh
$ git clone git://github.com/madhums/node-express-mongoose-demo.git
$ npm install
```

**NOTE:** Do not forget to set the facebook, twitter, google, linkedin and github `CLIENT_ID`s and `SECRET`s. In `development` env, you can set the env variables by doing

```sh
cp .env.example .env
```

and replace the values there. In `production` env, it is not safe to keep the ids and secrets in a file, so you need to set it up via commandline. If you are using heroku checkout how environment variables are set [here](https://devcenter.heroku.com/articles/config-vars).

If you want to use image uploads, don't forget to set these env variables for
imager config.

```sh
IMAGER_S3_KEY=AWS_S3_KEY
IMAGER_S3_SECRET=AWS_S3_SECRET
IMAGER_S3_BUCKET=AWS_S3_BUCKET
```

then

```sh
$ npm start
```

Then visit [http://localhost:3000/](http://localhost:3000/)

## Public APIs

### Articles
- **GET /articles**: List all articles
- **POST /articles**: Create a new article
- **GET /articles/:id**: Get a specific article
- **PUT /articles/:id**: Update an article
- **DELETE /articles/:id**: Delete an article

### Comments
- **POST /articles/:articleId/comments**: Add a comment to an article
- **DELETE /articles/:articleId/comments/:commentId**: Delete a comment

### Users
- **POST /users**: Create a new user
- **GET /users/:id**: Get user profile

## Configuration

### Environment Variables
- **FACEBOOK_CLIENTID**: Facebook OAuth client ID
- **FACEBOOK_SECRET**: Facebook OAuth secret
- **TWITTER_CLIENTID**: Twitter OAuth client ID
- **TWITTER_SECRET**: Twitter OAuth secret
- **GITHUB_CLIENTID**: GitHub OAuth client ID
- **GITHUB_SECRET**: GitHub OAuth secret
- **LINKEDIN_CLIENTID**: LinkedIn OAuth client ID
- **LINKEDIN_SECRET**: LinkedIn OAuth secret
- **GOOGLE_CLIENTID**: Google OAuth client ID
- **GOOGLE_SECRET**: Google OAuth secret
- **IMAGER_S3_KEY**: AWS S3 key for image uploads
- **IMAGER_S3_SECRET**: AWS S3 secret for image uploads
- **IMAGER_S3_BUCKET**: AWS S3 bucket for image uploads

## Tests

```sh
$ npm test
```

## License

MIT
