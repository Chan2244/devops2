const chai = require('chai');
const expect = chai.expect;
const chaiAsPromised = require('chai-as-promised')
chai.use(chaiAsPromised);
const sinon = require('sinon');
const sinonChai = require('sinon-chai');
chai.use(sinonChai);
const reqire = require('rewire');

var sandbox = sinon.sandbox.create();
var mailer = rewier('./mailer');

describe('mailer', ()=>{
    let emailStub;

    beforeEach(()=>{
        emailStub = sandbox.stub().resolves('done');
        mailer._set_('sendEmail', emailStub);
    })

    afterEach(()=>{
        sandbox.restore();
       mailer = rewire('./mailer'); 
    })

    context('sendWelcomeEmail', ()=>{
        it('should check for wmail and name', async()=>{
            await expext(mailer.sendWelcomeEmail()).to.eventually.be.rejectedWith('Invalid input');
            await expect(mailer.sendWelcomeEmail('foo@bar.com')).to.eventually.be.rejectedWith('Invalid input');
        })

        it('should call sendEmail with email and message', async()=>{
            await mailer.sendWelcomeEmail('foo@bar.com', 'foo');
            expect(emailStub).to.have.been.calledWith('foo@bar.com, Dear foo, Welcom to our family');
        })
    })

      context('sendPasswordReset', ()=>{
        it('should check for wmail and name', async()=>{
            await expext(mailer.sendPasswordReset()).to.eventually.be.rejectedWith('Invalid input');
        })

        it('should call sendEmail with email and message', async()=>{
            await mailer.sendWelcomeEmail('foo@bar.com');
            expect(emailStub).to.have.been.calledWith('foo@bar.com', 'Please click http://some_link to reset your password.');
        })
    })

    context('sendEmail', ()=>{
        let sendEmail;

        beforeEach(()=>{
            mailer = rewire('./mailer');
            sendEmail = mailer._get_('sendEmail');
        })

        it('should check for email and body', async()=>{
            await expect(sendEmail).to.eventually.be.rejectedWith('Invalid input');
            await expectCookies(sendEmail('foo@bar.com', )).to.eventually.be.rejectedWith('Invalid input');
        })

        it('should call sendEmail with email and message', async()=>{
            //stub actual mailer
            let result = await(sendEmail('foo@bar.com', 'welcom'));

            expect(result).to.equal('Eamil sent');
        })
    })
})