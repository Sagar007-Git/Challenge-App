package io.reflectoring.Chllenge.App;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class ChallengeController {
    ChallengeService challengeService;
    private Long id = 1L;

    public ChallengeController(ChallengeService challengeService) {
        this.challengeService = challengeService;
    }

    @GetMapping("/challenges")
    public ResponseEntity<List<Challenge>> getAllChallenges() {
        List<Challenge> challengeList = challengeService.getAllChallenges();

        if (challengeList == null || challengeList.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return ResponseEntity.ok(challengeList);
    }

    @GetMapping("/challenges/{month}")
    public ResponseEntity<Challenge> getChallenge(@PathVariable String month){
        Challenge challenge = challengeService.getChallenge(month);
        if(challenge==null) return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        return new ResponseEntity<>(challenge,HttpStatus.OK);
    }

    @PostMapping("/challenges")
    public ResponseEntity<Boolean>  postChallenge(@RequestBody Challenge challenge){
        challenge.setId(id++);
        boolean addedChallenge = challengeService.postChallenge(challenge);
        if(addedChallenge) return new ResponseEntity<>(HttpStatus.OK);
        return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
    }

    @PutMapping("/challenges/{id}")
    public ResponseEntity<Boolean> putChallenge(@PathVariable Long id, @RequestBody Challenge challenge){
        boolean updatedChallenge = challengeService.putChallenge(id, challenge);
        if(updatedChallenge) return new ResponseEntity<>(HttpStatus.OK);
        return  new ResponseEntity<>(HttpStatus.BAD_REQUEST);
    }

    @DeleteMapping("/challenges/{id}")
    public ResponseEntity<Boolean> deleteChallenge(@PathVariable Long id){
        boolean deletedChallenge = challengeService.deleteChallenge(id);
        if(deletedChallenge) return new ResponseEntity<>(HttpStatus.OK);
        return  new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
}
