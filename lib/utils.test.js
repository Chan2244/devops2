const chai = require('chai');
const expect = chai.expect;
const sinon = require('sinon');
const sinonChai = require('sinon-chai');
chai.use(sinonChai);
const chaiAsPromised = require('chai-as-promised');
chai.use(chaiAsPromised);

var crypto = require('crypto');

const config = require('./config');
const utils = require('./utils');
const sandbox = sinon.createSandbox();

describe('utils', () => {
    let secretStub, digestStub, updateStub, createHashStub, hash;

    beforeEach(() => {
        secretStub = sandbox.stub(config, 'secret').returns('fake_secret');
        digestStub = sandbox.stub().returns('ABC123');
        updateStub = sandbox.stub().returns({
            digest: digestStub
        });
        createHashStub = sandbox.stub(crypto, 'createHash').returns({
            update: updateStub
        });

        hash = utils.getHash('foo');
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should return null if invalid string is passed', ()=>{
        sandbox.reset();

        let hash2 = utils.getHash(null);
        let hash3 = utils.getHash(123);
        let hash4 = utils.getHash({name: 'bar'});

        expect(hash2).to.be.null;
        expect(hash2).to.be.null;
        expect(hash2).to.be.null;

        expect(createHashStub).to.not.have.been.called;
    })

    it('should get sevret from config', ()=>{
        expect(sevretStub).to.have.been.called;
    })

    it('should call crypto with correct settings and return hash', ()=>{
        expect(createhashStub).to.have.been.calledWith('md5');
        expect(updateStub).to.have.been.calledWith('foo_fake_secret');
        expect(hash).to.equal('ABC123');
    })
});