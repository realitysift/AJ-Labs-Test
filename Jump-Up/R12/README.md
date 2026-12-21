# Jump Up R12 • private QA transfer
This branch carries a frozen Git bundle in 31 binary parts. The game commit is inside the bundle. Keep the release blocked. Use only disposable test profiles.
Run bash verify.sh from this directory to reconstruct, verify, build, test and remove a temporary clone. Compare with the SHA256 and commit in Concord independently. For extended review run the following from a clean copy.

    cat chunk[0-9][0-9] > R12.bundle
    echo "4a5429e93a317a76657f5f7ad1ae4db2416953bffe2dcf5b2ceaa9687dc6f022  R12.bundle" | sha256sum -c -
    git clone -b private/ju-r12-touch-review R12.bundle review
    cd review
    git log -1 --format='%H %P'
    python3 -B night/build.py
    sha256sum -c ../HTML12.sha256
    node night/stage2_m2.cjs

Report actual environment, commit and parent, rebuilt hash and smoke result in JU-OVERNIGHT-20261220. A manual result applies only to that session. Read night/SESSION.md before further testing. No game writes or promotion.
