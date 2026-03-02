import passport from 'passport';
import jwt from 'passport-jwt';

const JWTStrategy = jwt.Strategy;
const ExtractJWT = jwt.ExtractJwt;

const initializePassport = () => {
    passport.use('jwt', new JWTStrategy({
        // Extraemos el token de las cookies
        jwtFromRequest: ExtractJWT.fromExtractors([(req) => req?.cookies?.coderCookieToken]),
        secretOrKey: 'coderSecret' // Misma clave que al generar el token
    }, async (jwt_payload, done) => {
        try {
            return done(null, jwt_payload);
        } catch (error) {
            return done(error);
        }
    }));
};

export default initializePassport;