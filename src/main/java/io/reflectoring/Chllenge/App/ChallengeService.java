package io.reflectoring.Chllenge.App;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ChallengeService {
    List<Challenge> challengeList = new ArrayList<>();

    public List<Challenge> getAllChallenges(){
        return challengeList;
    }

    public Challenge getChallenge(String month){
        for(Challenge challenge : challengeList){
            if(challenge.getMonth().equals(month)) return challenge;
        }
        return null;
    }

    public boolean postChallenge(Challenge challenge){
        return challengeList.add(challenge);
    }

    public boolean putChallenge(Long id, Challenge updateChallenge){
        for(Challenge challenge : challengeList){
            if(challenge.getId().equals(id)){
                challenge.setDescription(updateChallenge.getDescription());
                challenge.setMonth(updateChallenge.getMonth());
                return true;
            }
        }
        return false;
    }

    public boolean deleteChallenge(Long id){
        return challengeList.removeIf((c)->c.getId().equals(id));
    }
}
