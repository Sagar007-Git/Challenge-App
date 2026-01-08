package io.reflectoring.Chllenge.App;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ChallengeService {
//    List<Challenge> challengeList = new ArrayList<>();

    @Autowired
    ChallengeRepository challengeRepository;

    public ChallengeService(){}


    public List<Challenge> getAllChallenges(){
        return challengeRepository.findAll();
    }

    public Challenge getChallenge(String month){
        Optional<Challenge> challenge = challengeRepository.findByMonthIgnoreCase(month);
        return challenge.orElse(null);

//        for(Challenge challenge : challengeList){
//            if(challenge.getMonth().equals(month)) return challenge;
//        }
//        return null;
    }

    public boolean postChallenge(Challenge challenge){
        if(challenge!=null) {
            challengeRepository.save(challenge);
            return true;
        }else return false;
    }

    public boolean putChallenge(Long id, Challenge updateChallenge){
        Optional<Challenge> challenge = challengeRepository.findById(id);
        if(!challenge.isPresent()) {
            challenge.get().setMonth(updateChallenge.getMonth());
            challenge.get().setDescription(updateChallenge.getDescription());
            challengeRepository.save(challenge.get());
            return true;
        }
        return false;

//        for(Challenge challenge : challengeList){
//            if(challenge.getId().equals(id)){
//                challenge.setDescription(updateChallenge.getDescription());
//                challenge.setMonth(updateChallenge.getMonth());
//                return true;
//            }
//        }
//        return false;
    }

    public boolean deleteChallenge(Long id){
       Optional<Challenge> challenge =  challengeRepository.findById(id);
       if(challenge.isPresent()) {
           challengeRepository.deleteById(id);
           return true;
       }
       return false;

//        return challengeList.removeIf((c)->c.getId().equals(id));
    }
}
