"""Deterministic normalized floating-point PCM diagnostics; not a musical quality classifier."""
import numpy as np

def inspect_pcm(pcm, sr):
    x=np.asarray(pcm)
    if not isinstance(sr,(int,float)) or not np.isfinite(sr) or sr<=0: raise ValueError('invalid sample rate')
    if x.ndim==1: x=x[:,None]
    if x.ndim!=2 or not x.shape[0] or not x.shape[1]: raise ValueError('expected nonempty frames x channels')
    if x.dtype.kind!='f': raise ValueError('normalized float PCM required')
    if not np.isfinite(x).all(): return {'status':'fail','errors':['nonfinite PCM'],'warnings':[]}
    x=x.astype(np.float64); peak=float(np.max(np.abs(x))); warnings=[]; errors=[]
    if peak==0: errors.append('digital silence')
    elif peak<1e-5: warnings.append('very quiet signal')
    if peak>1: warnings.append('above normalized full scale')
    # Repeated same-sign rail samples indicate possible saturation, not proof of clipping.
    rail=(np.abs(x)>=.9999)
    if np.any(rail[1:] & rail[:-1] & (np.sign(x[1:])==np.sign(x[:-1]))): warnings.append('possible rail saturation')
    rms=np.sqrt(np.mean(x*x,axis=0)); dc=np.mean(x,axis=0)
    if np.any((np.abs(dc)>.01)&(np.abs(dc)>.1*rms)): warnings.append('possible DC offset')
    if x.shape[1]==2 and np.all(rms>1e-8):
        mono=np.sqrt(np.mean(np.mean(x,axis=1)**2)); ratio=mono/np.sqrt(np.mean(rms*rms))
        if ratio<.1: warnings.append('strong mono cancellation')
    return dict(status='fail' if errors else 'review' if warnings else 'pass',errors=errors,warnings=warnings,peak=peak,rms=rms.tolist(),dc=dc.tolist(),duration_s=len(x)/sr)
